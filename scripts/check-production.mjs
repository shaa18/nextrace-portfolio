import fs from 'node:fs';
import path from 'node:path';

const contentRoot = path.resolve('src/content');
const activeBlockers = [];
const infoNotes = [];

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(md|yaml|yml|json)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

// Track active caseStudySlug values so only unlinked case studies are treated as archived
const activeCaseStudySlugs = new Set();
const projectsDir = path.join(contentRoot, 'projects');
for (const file of walk(projectsDir)) {
  const text = fs.readFileSync(file, 'utf8');
  if (/visibility:\s*["']?(?:archived|hidden)["']?/i.test(text)) continue;
  const slugMatch = text.match(/caseStudySlug:\s*["']?([a-z0-9-]+)["']?/i);
  if (slugMatch && slugMatch[1]) activeCaseStudySlugs.add(slugMatch[1]);
}

for (const file of walk(contentRoot)) {
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');

  if (rel.startsWith('src/content/projects/') && /visibility:\s*["']?hidden["']?/i.test(text)) {
    infoNotes.push(`${rel} (temporarily hidden — preserved in CMS, excluded from public routes & sitemap)`);
    continue;
  }
  if (rel.startsWith('src/content/projects/') && /visibility:\s*["']?archived["']?/i.test(text)) {
    infoNotes.push(`${rel} (archived template — excluded from public routes)`);
    continue;
  }
  if (rel.startsWith('src/content/case-studies/')) {
    const baseName = path.basename(file, '.md');
    if (!activeCaseStudySlugs.has(baseName)) {
      infoNotes.push(`${rel} (unlinked template case study — excluded from public routes & sitemap)`);
      continue;
    }
  }
  if (rel.startsWith('src/content/field-notes/') && /^draft:\s*true/m.test(text)) {
    infoNotes.push(`${rel} (draft — hidden from public index)`);
    continue;
  }

  if (/isTemplatePlaceholder"?\s*:\s*true/i.test(text)) {
    activeBlockers.push(`${rel}: isTemplatePlaceholder is still true`);
  }
  if (/\[TEMPLATE\]/i.test(text)) {
    activeBlockers.push(`${rel}: contains [TEMPLATE] marker text`);
  }
  if (/Template Notice:/i.test(text)) {
    activeBlockers.push(`${rel}: contains Template Notice callout`);
  }
}

const siteJsonPath = path.join(contentRoot, 'profile/site.json');
if (fs.existsSync(siteJsonPath)) {
  const site = JSON.parse(fs.readFileSync(siteJsonPath, 'utf8'));
  if (!site.links?.github) activeBlockers.push('src/content/profile/site.json: links.github is empty');
  if (!site.links?.linkedin) activeBlockers.push('src/content/profile/site.json: links.linkedin is empty');
  if (!site.links?.email) activeBlockers.push('src/content/profile/site.json: links.email is empty');
  if (!site.links?.resumePath) {
    activeBlockers.push('src/content/profile/site.json: links.resumePath is empty');
  } else {
    const resumeFile = path.resolve('public', site.links.resumePath.replace(/^\/+/, ''));
    if (!fs.existsSync(resumeFile)) {
      activeBlockers.push(`src/content/profile/site.json: resume PDF missing at ${resumeFile}`);
    }
  }
}

const ogImage = path.resolve('public/assets/og-nextrace.png');
if (!fs.existsSync(ogImage)) {
  activeBlockers.push('public/assets/og-nextrace.png: missing Open Graph preview image');
}

if (infoNotes.length > 0) {
  console.log('\nInformational (excluded from public site):');
  for (const note of infoNotes) console.log(`  · ${note}`);
}

if (activeBlockers.length > 0) {
  console.error('\nProduction readiness check FAILED — active blockers remaining before public launch:\n');
  for (const item of activeBlockers) console.error(`  - ${item}`);
  console.error(`\nActive blockers: ${activeBlockers.length}\n`);
  process.exit(1);
}

console.log('\nProduction readiness check PASSED — zero active placeholders or missing required links.\n');
