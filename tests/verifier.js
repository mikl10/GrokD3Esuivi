// Atelier D3E, version d'essai : node tests/verifier.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');let ko=0;
const ck=(n,v,x)=>{if(!v)ko++;console.log(v?'ok':'KO',n,v?'':x??'')},TY={html:'text/html; charset=utf-8',json:'application/json',png:'image/png',jpg:'image/jpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(R)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':TY[f.split('.').pop()]||'text/plain'});r.end(fs.readFileSync(f))});
srv.listen(0,'127.0.0.1',async()=>{const B='http://127.0.0.1:'+srv.address().port+'/',b=await chromium.launch();try{

 await Promise.all([[390,'light'],[390,'dark'],[1280,'light'],[1280,'dark']].map(async([w,cs])=>{const c=await b.newContext({viewport:{width:w,height:820},colorScheme:cs}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
  // rien ne sort vers internet pendant le test
  await p.route(u=>!u.href.startsWith(B)&&/^http/.test(u.protocol),r=>r.abort());await p.goto(B);await p.waitForTimeout(1500);
  ck(w+' '+cs+' sans erreur',!er.length,er.join(' | '));ck(w+' '+cs+' rien ne dépasse',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));ck(w+' '+cs+' contenu affiché',(await p.innerText('body')).trim().length>100);
 }));
 }catch(e){ck('test arrêté : '+e.message.slice(0,300),false)}await b.close();srv.close();console.log(ko?ko+' échec(s)':'Tout passe');process.exit(ko?1:0)});
