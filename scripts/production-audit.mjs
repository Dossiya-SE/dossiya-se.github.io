const BASE_URL = new URL(process.env.BASE_URL || 'https://dossiya-se.github.io/');
const REQUIRE_METADATA = process.env.REQUIRE_METADATA === '1';
const MAX_ATTEMPTS = Number(process.env.AUDIT_ATTEMPTS || 6);
const RETRY_MS = Number(process.env.AUDIT_RETRY_MS || 5000);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchText(pathname, attempt = 1) {
  const url = new URL(pathname, BASE_URL);
  url.searchParams.set('__audit', `${Date.now()}-${attempt}`);
  const response = await fetch(url, {
    redirect: 'follow',
    cache: 'no-store',
    headers: {
      'user-agent': 'Dossiya-SE-production-audit/2.1',
      'cache-control': 'no-cache, no-store, max-age=0',
      pragma: 'no-cache'
    }
  });
  return { response, text: await response.text(), url: response.url };
}

async function fetchWithRetry(pathname, { required = true } = {}) {
  let lastError = null;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const result = await fetchText(pathname, attempt);
      if (result.response.ok) return result;
      lastError = new Error(`${result.url} returned HTTP ${result.response.status}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < MAX_ATTEMPTS) await sleep(RETRY_MS * attempt);
  }
  if (required) throw lastError ?? new Error(`Unable to fetch ${pathname}`);
  console.warn(`WARN: ${lastError?.message ?? `Unable to fetch ${pathname}`}`);
  return null;
}

async function fetchUntilMarkers(pathname, markers, label) {
  let lastError = null;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const result = await fetchText(pathname, attempt);
      if (!result.response.ok) {
        lastError = new Error(`${result.url} returned HTTP ${result.response.status}`);
      } else {
        const missing = markers.filter((marker) => !result.text.includes(marker));
        if (missing.length === 0) return result;
        lastError = new Error(`${label} deployment not propagated yet; missing marker: ${missing[0]}`);
      }
    } catch (error) {
      lastError = error;
    }

    if (attempt < MAX_ATTEMPTS) {
      console.log(`Waiting for ${label} deployment propagation (attempt ${attempt}/${MAX_ATTEMPTS})...`);
      await sleep(RETRY_MS * attempt);
    }
  }
  throw lastError ?? new Error(`Unable to verify deployed ${label}`);
}

function requireMarkers(text, markers, label) {
  for (const marker of markers) {
    if (!text.includes(marker)) throw new Error(`${label} missing marker: ${marker}`);
  }
}

function rejectMixedContent(text, label) {
  if (/\b(?:src|href)=["']http:\/\//i.test(text)) throw new Error(`${label} contains insecure http:// content.`);
}

const homeMarkers = [
  '<title>Dossiya Dakou · Computational and Mathematical Engineering</title>',
  'assets/portfolio-v2.css',
  'assets/academic-portfolio.css',
  'methods.html',
  'research-evidence.html',
  'academic.html',
  'Interdependent Power–Transportation Systems',
  'id="research"',
  'id="method"',
  'id="mathematics"',
  'id="work"',
  'id="profile"',
  'lab.html'
];
const home = await fetchUntilMarkers('/', homeMarkers, 'homepage');
rejectMixedContent(home.text, 'homepage');
const publication = await fetchUntilMarkers('/research/', ['data-workflow="Research publication workflow"','Python computes','Structured files preserve','Jekyll organizes','TypeScript visualizes'], 'publication workflow');
if (publication.text.includes('\\boxed{')) throw new Error('Research workflow still exposes raw TeX.');
await fetchUntilMarkers('/research/figures/fig-viability-004/', ['data-workflow="Figure provenance"'], 'figure provenance workflow');
const methods = await fetchUntilMarkers('/methods.html', ['assets/portfolio-v2-hero.svg','assets/portfolio-v2-method.svg','assets/dynamics-v1.css','assets/research-dynamics.js','id="ptMechanismCanvas"','data-derivation-console','Current system boundary','Power ↔ Transportation','mathjax@3.2.2'], 'research methods');
rejectMixedContent(methods.text,'research methods');
const evidencePage = await fetchUntilMarkers('/research-evidence.html',['data-evidence-id="THESIS-01"','data-evidence-id="THESIS-03"','data-evidence-id="LEAD-02"','0.877°C'],'detailed research evidence');
await fetchUntilMarkers('/academic.html',['Academic CV','id="profile"','id="service"'],'academic CV');
await fetchUntilMarkers('/projects.html',['Selected projects','id="computing"'],'projects');

const styles = await fetchUntilMarkers('/assets/portfolio-v2.css', [
  '--accent-primary: rgb(135, 206, 250);',
  '--accent-primary-strong: rgb(0, 191, 255);',
  '--accent-primary-graphic: rgb(45, 143, 214);',
  '--accent-primary-text: rgb(191, 232, 255);',
  '--research-power: rgb(200, 16, 46);',
  '--research-transport: rgb(22, 130, 58);',
  '--research-information: rgb(29, 78, 216);',
  '--research-organization: rgb(192, 38, 211);',
  '--research-math: rgb(109, 40, 217);',
  '--research-accent: rgb(135, 206, 250);',
  '.research-scope-note',
  '.research-rgb-legend',
  '--bg: #05070B;'
], 'portfolio-v2.css');

const dynamicsStyles = await fetchUntilMarkers('/assets/dynamics-v1.css', [
  '.hero-math-field',
  '.derivation-console',
  '.mechanism-explorer',
  '.math-card-art',
  '.geometry-lab-grid',
  '@media (prefers-reduced-motion:reduce)'
], 'dynamic mathematics styles');

const dynamicsModule = await fetchUntilMarkers('/assets/research-dynamics.js', [
  'export function rk4PTStep',
  'export function simulatePT',
  'export function signedViabilityMargin',
  'function initPTMechanism',
  'function initViabilityGeometry'
], 'dynamic research module');

function rgbHueSaturationLightness(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return { h: h * 60, s, l };
}
function rejectGoldAmberRgb(textValue, label) {
  for (const match of textValue.matchAll(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/gi)) {
    const { h, s, l } = rgbHueSaturationLightness(Number(match[1]), Number(match[2]), Number(match[3]));
    if (h >= 32 && h <= 72 && s >= 0.45 && l >= 0.18 && l <= 0.9) {
      throw new Error(`Deployed no-gold visual invariant violated in ${label}: ${match[0]}`);
    }
  }
}

for (const [label, textValue] of [
  ['portfolio-v2.css', styles.text],
  ['dynamics-v1.css', dynamicsStyles.text]
]) {
  rejectGoldAmberRgb(textValue, label);
  for (const pattern of [
    /--gold\b/i,
    /#(?:9a6700|d5ad47|d2a63c|d29922|b45309|a16207|f4c95d|fbbf24|facc15|f59e0b|fde68a)\b/i
  ]) {
    if (pattern.test(textValue)) throw new Error(`Deployed no-gold visual invariant violated in ${label}: ${pattern}`);
  }
}

function relativeLuminance([r,g,b]) {
  const lin=(v)=>{ const x=v/255; return x<=0.04045 ? x/12.92 : ((x+0.055)/1.055)**2.4; };
  return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b);
}
function contrastRatio(a,b) {
  const la=relativeLuminance(a), lb=relativeLuminance(b);
  return (Math.max(la,lb)+0.05)/(Math.min(la,lb)+0.05);
}
if (contrastRatio([40,120,205],[255,255,255]) < 4.5) throw new Error('Deployed light sky-blue text companion fails 4.5:1 contrast.');
if (contrastRatio([45,143,214],[255,255,255]) < 3.0) throw new Error('Deployed light sky-blue graphic companion fails 3:1 contrast.');

const hero = await fetchUntilMarkers('/assets/portfolio-v2-hero.svg', ['PHYSICAL REALITY', 'POWER', 'TRANSPORTATION', 'causal interfaces', 'MATHEMATICAL STRUCTURE', 'ENGINEERING DECISION', '--accent:#87CEFA', '--accent-stroke:#2D8FD6', '--accent-text:#BFE8FF', '--accent-text:#BFE8FF'], 'hero SVG');

const method = await fetchUntilMarkers('/assets/portfolio-v2-method.svg', ['Physical reality', 'Causal mechanisms', 'Mathematical structure', 'Uncertainty + validation', 'Engineering decision', '--accent:#87CEFA', '--accent-stroke:#2D8FD6', '--accent-text:#BFE8FF', '--accent-text:#BFE8FF'], 'method SVG');

const lab = await fetchUntilMarkers('/lab.html', [
  '<title>Dossiya Dakou · Computational Research Laboratory</title>',
  '<link rel="canonical" href="https://dossiya-se.github.io/lab.html" />',
  'Portfolio → Research → Laboratory',
  'Current research · primary physical boundary',
  'Generalized Power–Water–Transport–Solid-Waste resilience demonstrator',
  'id="viability-geometry"',
  'id="viabilityGeometryCanvas"',
  'g_\\psi=dp^2+\\psi^2dm^2',
  'id="phaseCanvas"','id="mathAtlas"','id="trajectoryChart"','id="phasePortrait"','id="inverseChart"','id="uqChart"','assets/app.js'
], 'research lab');
rejectMixedContent(lab.text, 'research lab');
const labOrder = ['id="research"','id="mathematics"','id="viability-geometry"','id="laboratory"','id="inverse"','id="uncertainty"','id="evidence"','id="trajectory"'];
for (let i = 1; i < labOrder.length; i += 1) {
  if (lab.text.indexOf(labOrder[i - 1]) >= lab.text.indexOf(labOrder[i])) {
    throw new Error(`Deployed Lab research-first narrative order violated: ${labOrder[i - 1]} must precede ${labOrder[i]}`);
  }
}
requireMarkers(lab.text, ['Secondary context'], 'research lab context boundary');

const labStyles = await fetchUntilMarkers('/assets/profile-v1.css', [
  '/* ---------- Research RGB system + LIGHT-SKY-BLUE-ACCENT-V1 ---------- */',
  '--research-power:rgb(255,123,130);',
  '--research-transport:rgb(86,211,100);',
  '--research-information:rgb(88,166,255);',
  '--research-organization:rgb(232,121,249);',
  '--research-math:rgb(163,113,247);',
  '--research-accent:rgb(135,206,250);',
  '.research-key.interface::before { background:var(--research-accent); }',
  '.research-scope-map',
  '.research-rgb-legend'
], 'lab research styles');

const model = await fetchWithRetry('/assets/model.js');
requireMarkers(model.text, ['function rk4Step', 'function simulate', 'function monteCarlo', 'function estimateHazardScale'], 'model.js');

const rigor = await fetchWithRetry('/RESEARCH_RIGOR.md');
requireMarkers(rigor.text, ['Research rigor and mathematical status', 'not a field-calibrated failure probability'], 'RESEARCH_RIGOR.md');

if (REQUIRE_METADATA) {
  requireMarkers(home.text, [
    '<link rel="canonical" href="https://dossiya-se.github.io/"',
    'property="og:title"',
    'type="application/ld+json"',
    'research.json'
  ], 'homepage metadata');

  for (const forbidden of [
    'github.com/Dossiya-SE/MSE-thesis',
    'github.com/Dossiya-SE/infrastructure-interface-resilience-review',
    'github.com/Dossiya-SE/responsible-gold-access-network-rgan',
    'github.com/Dossiya-SE/Dossiya-SE-mscfe-quantitative-finance-lab',
    'github.com/Dossiya-SE/Kudo-IA',
    'github.com/Dossiya-SE/Optimization-for-sustainability-and-resilience'
  ]) {
    if ([home.text,methods.text,evidencePage.text,lab.text].some(s=>s.includes(forbidden))) throw new Error(`Public homepage exposes private repository URL: ${forbidden}`);
  }

  const research = await fetchUntilMarkers('/research.json', ['"schemaVersion": "2.0.0"', '"title": "Interdependent Power–Transportation Systems"'], 'research metadata');
  const data = JSON.parse(research.text);
  if (data.currentResearch?.title !== 'Interdependent Power–Transportation Systems') throw new Error('Current research identity mismatch.');
  if (!data.currentResearch?.physicalSystems?.includes('power') || !data.currentResearch?.physicalSystems?.includes('transportation')) {
    throw new Error('Power + transportation focus missing from production metadata.');
  }
  if (data.legacyDemonstrator?.epistemicStatus !== 'demonstrator' || data.legacyDemonstrator?.calibrated !== false) {
    throw new Error('Legacy research lab must remain explicitly uncalibrated demonstrator work.');
  }
  if (data.scientificIntegrity?.profileInvariant !== 'claim strength <= evidence strength') {
    throw new Error('Scientific-integrity invariant missing from production metadata.');
  }

  const evidence = await fetchUntilMarkers('/research-evidence.json', ['"THESIS-01"', '"MATH-01"', '"THESIS-HIST-01"'], 'public evidence registry');
  const registry = JSON.parse(evidence.text);
  if (registry.entries.length !== 11) throw new Error('Public evidence registry incomplete.');
  requireMarkers(evidencePage.text, ['0.877°C', 'data-evidence-id="THESIS-03"'], 'updated evidence cards');
  requireMarkers(lab.text, ['id="verified-benchmarks"', 'data-evidence-id="THESIS-01"'], 'updated laboratory evidence');
  const robots = await fetchWithRetry('/robots.txt');
  requireMarkers(robots.text, ['User-agent: *', 'Sitemap: https://dossiya-se.github.io/sitemap.xml'], 'robots.txt');

  const sitemap = await fetchUntilMarkers('/sitemap.xml', ['https://dossiya-se.github.io/', 'https://dossiya-se.github.io/lab.html'], 'sitemap');
}

async function checkExternal(url, label) {
  try {
    const response = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Dossiya-SE-production-audit/2.1' } });
    if (!response.ok) console.warn(`WARN: ${label} returned HTTP ${response.status}`);
    else console.log(`External dependency reachable: ${label}`);
  } catch (error) {
    console.warn(`WARN: external dependency check failed for ${label}: ${error.message}`);
  }
}

await Promise.all([
  checkExternal('https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-mml-chtml.js', 'MathJax 3.2.2'),
  checkExternal('https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js', 'D3 7.9.0 for preserved lab')
]);

console.log(`Production audit passed for ${BASE_URL.href}${REQUIRE_METADATA ? ' with hardened metadata enforcement' : ''}.`);
