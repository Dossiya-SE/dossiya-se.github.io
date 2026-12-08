import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve('_site');
const routes={
 'research/index.html':[],
 'thesis/index.html':[],
 'publications/index.html':[],
 'research/stages/01-structure/index.html':[],
 'research/stages/02-causality/index.html':[],
 'research/stages/03-dynamics/index.html':['\\dot{Y}=F_{\\mathcal G}(Y,u,\\eta;\\theta).'],
 'research/stages/04-observation/index.html':[],
 'research/stages/05-viability/index.html':['K'],
 'research/stages/06-sustainability/index.html':[],
 'research/stages/07-transformation/index.html':[],
 'research/models/pt-hybrid-v2/index.html':['\\mathcal G_{P,T}\\rightarrow F_{\\mathcal G}\\rightarrow Y(t)\\rightarrow \\mathcal V\\rightarrow u^\\star.'],
 'research/experiments/exp-004-viability-boundary/index.html':[],
 'research/figures/fig-viability-004/index.html':[]
};
const compact=s=>s.replace(/\s+/g,'');
for(const [route,expected] of Object.entries(routes)){
 const html=fs.readFileSync(path.join(root,route),'utf8');
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
 assert.ok(main,route+' missing main');
 const pattern=/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
 const math=[...main.matchAll(pattern)].map(m=>compact(m[1]??m[2]));
 assert.deepEqual(math,expected.map(compact),route+' equation count or TeX body changed');
 const remainder=main.replace(pattern,'').replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
 assert.doesNotMatch(remainder,/\\(?:boxed|text|rightarrow|mathcal|dot|theta|eta|star)\b|\\[\[\]()]/,route+' orphan TeX');
 if(route==='research/index.html')assert.match(main,/<ol class="publication-workflow" data-workflow="Research publication workflow"/);
 if(route==='research/figures/fig-viability-004/index.html')assert.match(main,/<ol class="publication-workflow" data-workflow="Figure provenance"/);
}
console.log('PASS: 13 generated research pages; 3 exact TeX expressions; 2 semantic workflows; no orphan TeX.');
