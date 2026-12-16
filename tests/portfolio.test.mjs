import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { PROJECTS, TIER_1_PROJECTS, TIER_2_PROJECTS } from '../src/data/projects.ts';
import { SITE_CONFIG } from '../src/data/site.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

test('Tier 1 contains the 4 expected flagship projects', () => {
  const expected = ['AgoraCampus', 'Muvra', 'visual-parts-catalog', 'PurpleNoBreak'];
  const actual = TIER_1_PROJECTS.map((p) => p.name);
  assert.deepEqual(actual, expected);
});

test('Tier 2 contains the 4 expected support projects', () => {
  const expected = [
    'NexoComanda',
    'clasificador-arte-cnn',
    'industrial-vision-lab',
    'servicios-limpieza-concepcion'
  ];
  const actual = TIER_2_PROJECTS.map((p) => p.name);
  assert.deepEqual(actual, expected);
});

test('Carretea2 is excluded from the portfolio project grid', () => {
  const hasCarretea2 = PROJECTS.some(
    (p) =>
      p.id.toLowerCase().includes('carretea') ||
      p.name.toLowerCase().includes('carretea') ||
      p.repoName.toLowerCase().includes('carretea')
  );
  assert.equal(hasCarretea2, false);
});

test('All projects have valid GitHub URLs under AshCrow13', () => {
  const githubPattern = /^https:\/\/github\.com\/AshCrow13\/[A-Za-z0-9._-]+$/;
  for (const project of PROJECTS) {
    assert.match(project.repoUrl, githubPattern, `Invalid repoUrl for ${project.name}`);
    assert.equal(
      project.repoUrl,
      `https://github.com/AshCrow13/${project.repoName}`,
      `repoUrl must match repoName for ${project.name}`
    );
    if (project.liveDemoUrl) {
      assert.match(project.liveDemoUrl, /^https:\/\//, `Invalid liveDemoUrl for ${project.name}`);
    }
  }
});

test('Bilingual completeness (ES and EN) for site config, pages, and all projects', () => {
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/index.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/en/index.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/404.astro')), true);

  for (const lang of ['es', 'en']) {
    assert.ok(SITE_CONFIG.seo[lang].title.length > 10);
    assert.ok(SITE_CONFIG.seo[lang].description.length > 20);
    assert.ok(SITE_CONFIG.hero[lang].headline.length > 5);
    assert.equal(SITE_CONFIG.hero[lang].metrics.length, 4);
    assert.equal(SITE_CONFIG.stackCategories[lang].length, 4);
  }

  for (const project of PROJECTS) {
    for (const lang of ['es', 'en']) {
      const copy = project.copy[lang];
      assert.ok(copy.tagline.length > 10, `${project.name} (${lang}) missing tagline`);
      assert.ok(copy.problem.length > 10, `${project.name} (${lang}) missing problem`);
      assert.equal(
        copy.achievements.length,
        3,
        `${project.name} (${lang}) must have 3 achievements`
      );
      for (const ach of copy.achievements) {
        assert.ok(ach.length > 10, `${project.name} (${lang}) achievement too short`);
      }
      assert.ok(copy.imageAlt.length > 5, `${project.name} (${lang}) missing imageAlt`);
      if (project.tier === 2) {
        assert.ok(copy.vertical && copy.vertical.length > 2, `${project.name} (${lang}) missing vertical`);
      }
    }
  }
});

test('All local images referenced in public/ exist on disk', () => {
  assert.equal(fs.existsSync(path.join(PUBLIC_DIR, 'favicon.svg')), true, 'Missing public/favicon.svg');

  for (const lang of ['es', 'en']) {
    const ogRel = SITE_CONFIG.seo[lang].ogImage.replace(/^\//, '');
    assert.equal(fs.existsSync(path.join(PUBLIC_DIR, ogRel)), true, `Missing ${ogRel}`);
  }

  for (const project of PROJECTS) {
    const imagePaths =
      typeof project.image === 'string'
        ? [project.image]
        : [project.image.es, project.image.en];

    for (const imgPath of imagePaths) {
      assert.ok(imgPath.startsWith('/images/projects/'), `Unexpected image path: ${imgPath}`);
      const diskPath = path.join(PUBLIC_DIR, imgPath.replace(/^\//, ''));
      assert.equal(fs.existsSync(diskPath), true, `Missing asset on disk: ${diskPath}`);
    }
  }
});

test('No orphan assets exist in public/images/projects/', () => {
  const projectsDir = path.join(PUBLIC_DIR, 'images', 'projects');
  const filesOnDisk = fs.readdirSync(projectsDir).map((file) => `/images/projects/${file}`);
  const referenced = new Set();

  for (const project of PROJECTS) {
    if (typeof project.image === 'string') {
      referenced.add(project.image);
    } else {
      referenced.add(project.image.es);
      referenced.add(project.image.en);
    }
  }

  const orphans = filesOnDisk.filter((filePath) => !referenced.has(filePath));
  assert.deepEqual(orphans, [], `Orphan assets found in public/images/projects/: ${orphans.join(', ')}`);
});

test('Built dist HTML files exist, respect base /portfolio-landing/, and 404 omits canonical', () => {
  const distDir = path.join(ROOT_DIR, 'dist');
  const indexHtmlPath = path.join(distDir, 'index.html');
  const enIndexHtmlPath = path.join(distDir, 'en', 'index.html');
  const notFoundHtmlPath = path.join(distDir, '404.html');

  assert.equal(fs.existsSync(indexHtmlPath), true, 'Missing dist/index.html');
  assert.equal(fs.existsSync(enIndexHtmlPath), true, 'Missing dist/en/index.html');
  assert.equal(fs.existsSync(notFoundHtmlPath), true, 'Missing dist/404.html');

  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const enIndexHtml = fs.readFileSync(enIndexHtmlPath, 'utf8');
  const notFoundHtml = fs.readFileSync(notFoundHtmlPath, 'utf8');

  assert.match(indexHtml, /href="\/portfolio-landing\/favicon\.svg"/);
  assert.match(indexHtml, /href="\/portfolio-landing\/en\/"/);
  assert.match(indexHtml, /src="\/portfolio-landing\/images\/projects\//);
  assert.match(indexHtml, /rel="canonical" href="https:\/\/ashcrow13\.github\.io\/portfolio-landing\/"/);
  assert.match(indexHtml, /href="https:\/\/muvra\.ashcrow13\.workers\.dev"/);
  assert.match(indexHtml, /href="https:\/\/servicios-limpieza-concepcion\.ashcrow13\.workers\.dev"/);
  assert.match(indexHtml, /href="https:\/\/nexocomanda\.onrender\.com"/);
  assert.match(indexHtml, /30–50 s/);

  assert.match(enIndexHtml, /href="\/portfolio-landing\/"/);
  assert.match(enIndexHtml, /rel="canonical" href="https:\/\/ashcrow13\.github\.io\/portfolio-landing\/en\/"/);
  assert.match(enIndexHtml, /href="https:\/\/muvra\.ashcrow13\.workers\.dev"/);
  assert.match(enIndexHtml, /href="https:\/\/servicios-limpieza-concepcion\.ashcrow13\.workers\.dev"/);
  assert.match(enIndexHtml, /href="https:\/\/nexocomanda\.onrender\.com"/);
  assert.match(enIndexHtml, /30–50s/);

  assert.match(notFoundHtml, /name="robots" content="noindex, nofollow"/);
  assert.match(notFoundHtml, /href="\/portfolio-landing\/"/);
  assert.match(notFoundHtml, /href="\/portfolio-landing\/en\/"/);
  assert.equal(notFoundHtml.includes('rel="canonical"'), false, '404.html must not include rel="canonical"');
  assert.equal(notFoundHtml.includes('hreflang='), false, '404.html must not include hreflang');
  assert.equal(notFoundHtml.includes('property="og:url"'), false, '404.html must not include og:url');
});
