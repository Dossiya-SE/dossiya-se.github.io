import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8');
const home=read('index.html'),methods=read('methods.html'),evidence=read('research-evidence.html'),academic=read('academic.html'),lab=read('lab.html');
const ids=s=>[...s.matchAll(/data-evidence-id="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(ids(home),['THESIS-01','THESIS-03','NUS-01','MATH-01']);
assert.equal((home.match(/<section\b/g)||[]).length,6);
assert.equal(new Set(ids(evidence)).size,JSON.parse(read('research-evidence.json')).entries.length);
assert.ok(!home.includes('data-hero-motion-toggle')&&!home.includes('ptMechanismCanvas')&&!home.includes('<canvas'));
assert.ok(methods.includes('ptMechanismCanvas')&&methods.includes('data-hero-motion-toggle'));
for(const marker of ['id="profile"','id="service"','id="skills"'])assert.ok(academic.includes(marker),marker);
for(const marker of ['id="laboratory"','id="inverse"','id="uncertainty"','id="verified-benchmarks"','id="viability-geometry"'])assert.ok(lab.includes(marker),marker);
for(const route of ['research/','academic.html','projects.html','publications/','lab.html'])assert.ok(home.includes('href="'+route+'"'),route);
for(const [path,s] of [['index.html',home],['methods.html',methods],['research-evidence.html',evidence],['academic.html',academic],['projects.html',read('projects.html')],['lab.html',lab]]){
 const links=[...s.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
 const anchors=new Set([...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
 for(const href of links.filter(x=>x.startsWith('#')&&x.length>1))assert.ok(anchors.has(href.slice(1)),path+' broken local anchor '+href);
}
console.log('PASS: six homepage sections, four flagship records, all detailed evidence, preserved scientific interactions, CV and navigation.');
