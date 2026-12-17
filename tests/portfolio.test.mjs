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
    if (project.releaseUrl) {
      assert.match(project.releaseUrl, /^https:\/\/github\.com\/AshCrow13\//, `Invalid releaseUrl for ${project.name}`);
    }
  }

  const purple = PROJECTS.find((p) => p.id === 'purplenobreak');
  assert.ok(purple?.releaseUrl?.includes('/releases/tag/v0.3.1'), 'PurpleNoBreak must include v0.3.1 releaseUrl');
});

test('Bilingual completeness (ES and EN) for site config, pages, and all projects', () => {
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/index.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/en/index.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/proyectos/index.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/en/projects/index.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/proyectos/[id].astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/en/projects/[id].astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/sobre-mi.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/en/about.astro')), true);
  assert.equal(fs.existsSync(path.join(ROOT_DIR, 'src/pages/404.astro')), true);

  assert.match(SITE_CONFIG.author.linkedinUrl, /^https:\/\/www\.linkedin\.com\/in\//);
  assert.match(SITE_CONFIG.author.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);

  for (const lang of ['es', 'en']) {
    assert.ok(SITE_CONFIG.seo[lang].title.length > 10);
    assert.ok(SITE_CONFIG.seo[lang].description.length > 20);
    assert.ok(SITE_CONFIG.hero[lang].headline.length > 5);
    assert.equal(SITE_CONFIG.hero[lang].metrics.length, 4);
    assert.equal(SITE_CONFIG.homeSnapshots[lang].length, 3);
    assert.equal(SITE_CONFIG.aboutBio[lang].length, 2);
    assert.equal(SITE_CONFIG.experience[lang].length, 3);
    assert.equal(SITE_CONFIG.education[lang].length, 2);
    assert.equal(SITE_CONFIG.languages[lang].length, 2);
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

test('Built dist multi-page HTML files exist, respect base /portfolio-landing/, and 404 omits canonical', () => {
  const distDir = path.join(ROOT_DIR, 'dist');
  const requiredPages = [
    'index.html',
    'en/index.html',
    'proyectos/index.html',
    'en/projects/index.html',
    'sobre-mi/index.html',
    'en/about/index.html',
    'proyectos/nexocomanda/index.html',
    'en/projects/muvra/index.html',
    '404.html'
  ];

  for (const rel of requiredPages) {
    assert.equal(fs.existsSync(path.join(distDir, rel)), true, `Missing dist/${rel}`);
  }

  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const enIndexHtml = fs.readFileSync(path.join(distDir, 'en', 'index.html'), 'utf8');
  const proyectosHtml = fs.readFileSync(path.join(distDir, 'proyectos', 'index.html'), 'utf8');
  const enProjectsHtml = fs.readFileSync(path.join(distDir, 'en', 'projects', 'index.html'), 'utf8');
  const nexoDetailHtml = fs.readFileSync(path.join(distDir, 'proyectos', 'nexocomanda', 'index.html'), 'utf8');
  const muvraDetailEnHtml = fs.readFileSync(path.join(distDir, 'en', 'projects', 'muvra', 'index.html'), 'utf8');
  const purpleDetailEsHtml = fs.readFileSync(path.join(distDir, 'proyectos', 'purplenobreak', 'index.html'), 'utf8');
  const purpleDetailEnHtml = fs.readFileSync(path.join(distDir, 'en', 'projects', 'purplenobreak', 'index.html'), 'utf8');
  const aboutEsHtml = fs.readFileSync(path.join(distDir, 'sobre-mi', 'index.html'), 'utf8');
  const aboutEnHtml = fs.readFileSync(path.join(distDir, 'en', 'about', 'index.html'), 'utf8');
  const notFoundHtml = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');

  assert.match(indexHtml, /href="\/portfolio-landing\/favicon\.svg"/);
  assert.match(indexHtml, /href="\/portfolio-landing\/en\/"/);
  assert.match(indexHtml, /src="\/portfolio-landing\/images\/projects\//);
  assert.match(indexHtml, /rel="canonical" href="https:\/\/ashcrow13\.github\.io\/portfolio-landing\/"/);
  assert.match(indexHtml, /href="https:\/\/muvra\.ashcrow13\.workers\.dev"/);
  assert.equal(indexHtml.includes('ashcrow-theme-lab'), false, 'Temporary Style Lab script must be removed');
  assert.equal(indexHtml.includes('Style Lab'), false, 'Temporary Style Lab switcher must be removed');

  assert.match(enIndexHtml, /href="\/portfolio-landing\/"/);
  assert.match(enIndexHtml, /rel="canonical" href="https:\/\/ashcrow13\.github\.io\/portfolio-landing\/en\/"/);
  assert.match(enIndexHtml, /href="https:\/\/muvra\.ashcrow13\.workers\.dev"/);

  assert.match(proyectosHtml, /rel="canonical" href="https:\/\/ashcrow13\.github\.io\/portfolio-landing\/proyectos\/"/);
  assert.match(proyectosHtml, /href="https:\/\/servicios-limpieza-concepcion\.ashcrow13\.workers\.dev"/);
  assert.match(proyectosHtml, /href="https:\/\/nexocomanda\.onrender\.com"/);
  assert.match(proyectosHtml, /30–50 s/);

  assert.match(enProjectsHtml, /rel="canonical" href="https:\/\/ashcrow13\.github\.io\/portfolio-landing\/en\/projects\/"/);
  assert.match(enProjectsHtml, /href="https:\/\/servicios-limpieza-concepcion\.ashcrow13\.workers\.dev"/);
  assert.match(enProjectsHtml, /href="https:\/\/nexocomanda\.onrender\.com"/);
  assert.match(enProjectsHtml, /30–50s/);

  assert.match(nexoDetailHtml, /href="https:\/\/nexocomanda\.onrender\.com"/);
  assert.match(muvraDetailEnHtml, /href="https:\/\/muvra\.ashcrow13\.workers\.dev"/);
  assert.match(purpleDetailEsHtml, /releases\/tag\/v0\.3\.1/);
  assert.match(purpleDetailEnHtml, /releases\/tag\/v0\.3\.1/);

  for (const aboutHtml of [aboutEsHtml, aboutEnHtml]) {
    assert.match(aboutHtml, /MasterBase/);
    assert.match(aboutHtml, /Falabella/);
    assert.match(aboutHtml, /Universidad del Bío-Bío/);
    assert.match(aboutHtml, /linkedin\.com\/in\/omar-castro-dev/);
    assert.equal(aboutHtml.includes('8831'), false, 'Phone number must not be exposed in public portfolio');
  }

  assert.match(notFoundHtml, /name="robots" content="noindex, nofollow"/);
  assert.match(notFoundHtml, /href="\/portfolio-landing\/"/);
  assert.match(notFoundHtml, /href="\/portfolio-landing\/en\/"/);
  assert.equal(notFoundHtml.includes('rel="canonical"'), false, '404.html must not include rel="canonical"');
  assert.equal(notFoundHtml.includes('hreflang='), false, '404.html must not include hreflang');
  assert.equal(notFoundHtml.includes('property="og:url"'), false, '404.html must not include og:url');

  const robotsPath = path.join(distDir, 'robots.txt');
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  assert.equal(fs.existsSync(robotsPath), true, 'Missing dist/robots.txt');
  assert.equal(fs.existsSync(sitemapPath), true, 'Missing dist/sitemap.xml');

  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');

  assert.match(robotsTxt, /Sitemap:\s*https:\/\/ashcrow13\.github\.io\/portfolio-landing\/sitemap\.xml/);
  assert.match(sitemapXml, /<urlset/i);
  assert.equal(sitemapXml.includes('404.html'), false, 'sitemap.xml must exclude 404.html');

  const expectedSitemapUrls = [
    'https://ashcrow13.github.io/portfolio-landing/',
    'https://ashcrow13.github.io/portfolio-landing/sobre-mi/',
    'https://ashcrow13.github.io/portfolio-landing/proyectos/',
    'https://ashcrow13.github.io/portfolio-landing/en/',
    'https://ashcrow13.github.io/portfolio-landing/en/about/',
    'https://ashcrow13.github.io/portfolio-landing/en/projects/',
    ...PROJECTS.flatMap((project) => [
      `https://ashcrow13.github.io/portfolio-landing/proyectos/${project.id}/`,
      `https://ashcrow13.github.io/portfolio-landing/en/projects/${project.id}/`
    ])
  ];

  for (const expectedUrl of expectedSitemapUrls) {
    assert.equal(
      sitemapXml.includes(`<loc>${expectedUrl}</loc>`),
      true,
      `Missing expected sitemap URL: ${expectedUrl}`
    );
  }
});
