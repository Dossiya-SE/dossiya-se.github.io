const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const assert=require('node:assert/strict');
const root=path.resolve('_site');
const mjRoot=path.dirname(require.resolve('mathjax/es5/tex-mml-chtml.js'));
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff':'font/woff','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  let file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
 }catch(e){res.writeHead(400);res.end();}
});
const cases=[
 ['/research/',0,4],
 ['/thesis/',0,0],
 ['/publications/',0,0],
 ...['01-structure','02-causality','03-dynamics','04-observation','05-viability','06-sustainability','07-transformation'].map((p,i)=>['/research/stages/'+p+'/',[2,4].includes(i)?1:0,0]),
 ['/research/models/pt-hybrid-v2/',1,0],
 ['/research/experiments/exp-004-viability-boundary/',0,0],
 ['/research/figures/fig-viability-004/',0,6]
];
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  for(const width of [390,1280]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   // Serve exactly the pinned MathJax files; eliminate CDN variability in verification.
   await page.route('https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/**',async route=>{
    const rel=new URL(route.request().url()).pathname.split('/es5/')[1];
    const file=path.resolve(mjRoot,rel);
    if(!file.startsWith(mjRoot+path.sep)||!fs.existsSync(file)){await route.abort();return;}
    await route.fulfill({path:file,contentType:mime[path.extname(file)]||'application/octet-stream',headers:{'Access-Control-Allow-Origin':'*'}});
   });
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   for(const [route,count,steps] of cases){
    const response=await page.goto('http://127.0.0.1:'+server.address().port+route,{waitUntil:'load'});
    assert.equal(response.status(),200,route);
    await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));
    await page.evaluate(()=>window.MathJax.startup.promise);
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('main mjx-container').count(),count,route+' rendered equations');
    assert.equal(await page.locator('main mjx-merror, main [data-mjx-error]').count(),0,route+' MathJax error');
    assert.equal(await page.locator('main .publication-workflow > li').count(),steps,route+' workflow steps');
    const visible=await page.locator('main').innerText();
    assert.doesNotMatch(visible,/\\(?:boxed|text|rightarrow|mathcal|dot|theta|eta|star)\b/,route+' visible raw TeX');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' viewport overflow '+width);
   }
   assert.deepEqual(errors,[],'browser errors '+width);
   console.log('PASS: all 13 research pages render correctly at '+width+' px; MathJax equations and workflows visible.');
   await page.close();
  }
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
