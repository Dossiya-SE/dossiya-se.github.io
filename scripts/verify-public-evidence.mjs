import fs from 'node:fs';
import assert from 'node:assert/strict';
const registry=JSON.parse(fs.readFileSync('research-evidence.json','utf8'));
const research=JSON.parse(fs.readFileSync('research.json','utf8'));
const home=fs.readFileSync('index.html','utf8'),lab=fs.readFileSync('lab.html','utf8');
const evidence=fs.readFileSync('research-evidence.html','utf8'),academic=fs.readFileSync('academic.html','utf8'),projects=fs.readFileSync('projects.html','utf8'),methods=fs.readFileSync('methods.html','utf8');
const atlas=JSON.parse(fs.readFileSync('research-ecosystem.json','utf8'));
const publicSlugs=new Set(["chatbot","testasu","Data-Science-an-Machine-Learning","Python-for-rapid-engineering-solution","dossiyadakou-mac-project","Dossiya-SE","Dossiya-SE-Dossiya-SE","dossiya-se.github.io","africa-energy-dignity","Differential-geometry-and-Mathematics-arts-for-sustainability-and-resilience","Math-Surface-Engineer-Demo","Agentic-AI-for-Zotero"]);
const restricted=["infrastructure-interface-resilience-review","Dossiya-SE-mscfe-quantitative-finance-lab","responsible-gold-access-network-rgan","Kudo-IA","MSE-thesis","Optimization-for-sustainability-and-resilience"];
const byId=new Map(registry.entries.map(x=>[x.id,x]));
assert.equal(byId.size,registry.entries.length);
const math=byId.get('MATH-01');
for(const surface of [home,evidence])assert.ok(surface.includes(math.metric),'Mathematics verification count differs from registry');
assert.ok(evidence.includes(math.url),'Mathematics verification source missing');
assert.ok(!byId.get('FIN-01').url,'Restricted coursework must not be attributed to an unrelated public repository');
for(const e of registry.entries){for(const key of ['id','kind','metric','result','boundary','source'])assert.ok(e[key],e.id+' missing '+key);assert.ok(evidence.includes('data-evidence-id="'+e.id+'"'),e.id+' missing detailed evidence card');}
for(const id of ['THESIS-01','THESIS-02','THESIS-03','NUS-01','SURI-01'])assert.ok(lab.includes('data-evidence-id="'+id+'"'),id+' missing lab card');
for(const slug of restricted){for(const surface of [home,lab,evidence,academic,projects,methods,JSON.stringify(research),JSON.stringify(atlas),JSON.stringify(registry)])assert.ok(!surface.includes('github.com/Dossiya-SE/'+slug),'restricted or obsolete repository link: '+slug);assert.ok(!atlas.children.flatMap(f=>f.children).some(r=>r.repo===slug));}
assert.deepEqual(new Set(atlas.children.flatMap(f=>f.children.map(r=>r.repo))),publicSlugs);
for(const p of research.publicProjects){assert.equal(p.visibility,'public');assert.ok(publicSlugs.has(p.repository.split('/').pop()));}
const h=research.currentResearch.preliminaryModelEvidence;assert.equal(h.nObservations,8592);assert.equal(h.hindcastHorizonHours,24);assert.ok(Math.abs(100*(1-h.physicsRMSEC/h.persistenceRMSEC)-h.reportedReductionPercent)<0.1);assert.equal(h.evidenceId,'THESIS-01');assert.ok(h.qualifications.includes('Reused evaluation'));
assert.ok(registry.historicalExperiments[0].boundary.includes('distinct'));
assert.ok(lab.includes('synthetic')&&lab.includes('not thesis calibration'));
assert.equal(research.legacyDemonstrator.calibrated,false);
console.log('PASS: public evidence registry, homepage/lab correspondence, numerical consistency, repository access and validation boundaries.');
