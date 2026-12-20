const guides={
'web-design-change-order':['Web design change order template','Two new landing pages','The approved sitemap includes five pages. Two campaign pages need new layouts and QA.','8','75','2','List what changes on each page. Include responsive states, who supplies copy, revision limits and when the new deadline starts. If the client needs the original date, propose replacing a lower-priority page of comparable effort.'],
'shopify-scope-creep':['Shopify scope creep calculator','Add a product bundle selector','The original build covers a standard product page. The new selector needs variant handling and cart testing.','12','85','3','Check inventory rules, discounts, sold-out states and mobile cart behavior. Put recurring app fees in a separate client expense. Ask who owns ongoing support before quoting.'],
'video-editing-revisions':['Extra video revision fee calculator','Three social cutdowns','The approved master is 90 seconds. The client now needs three captioned vertical cuts.','6','55','1','Agree on aspect ratios, captions, export formats and review rounds. Count edit time and final QC separately. A smaller alternative might be a single cut in one format.'],
'agency-margin-calculator':['Agency project margin calculator','Additional QA pass','One extra browser and accessibility review after content changes.','5','70','1','Use estimated total delivery cost, including work already done and work remaining. A 40% margin on $600 of extra cost requires a $1,000 fee. Adding a 40% markup gives $840 and a margin of only 28.6%.']
}
const base='https://scopepencil.ivorysunbird128.chatgpt.site'
const paths=Object.keys(guides)
function calc(f,c,m,h,r,e){
 const cost=Math.round((h*r+e)*100)/100
 const fee=Math.ceil(cost*100/(1-m/100)-1e-7)/100
 return {cost,fee,before:100*(f-c)/f,free:100*(f-c-cost)/f,paid:100*(f+fee-c-cost)/(f+fee)}
}
export default {async fetch(req,env){
const url=new URL(req.url),slug=url.pathname.slice(1)
if(req.method==='POST' && ['interest','event'].includes(slug)){
 if(req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>1500)return new Response(null,{status:400})
 try{
 const b=await req.json(),src=[...paths,'direct','share','launch','partner'].includes(b.source)?b.source:'direct'
 if(slug==='event'&&['open','edit','draft','export','offer','share'].includes(b.action)){
 await env.DB.prepare("INSERT INTO activity(day,action,source) VALUES(date('now'),?,?) ON CONFLICT(day,action,source) DO UPDATE SET events=events+1").bind(b.action,src).run()
 }else if(slug==='interest'&&b.consent===true&&typeof b.email==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)&&b.email.length<=254&&typeof b.studio==='string'&&b.studio.trim()&&b.studio.length<=80&&!b.website){
 await env.DB.prepare('INSERT OR IGNORE INTO inquiries(email,studio,source,offer) VALUES(?,?,?,?)').bind(b.email.toLowerCase(),b.studio.trim(),src,'Branded setup USD 499').run()
 }else return new Response(null,{status:400})
 return new Response(null,{status:204})
 }catch{return new Response(null,{status:503})}
}
if(slug==='robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml')
if(slug==='sitemap.xml')return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...paths].map(x=>'<url><loc>'+base+'/'+x+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml'}})
if(slug&&!paths.includes(slug))return new Response('Page not found',{status:404})
const g=guides[slug]||guides[paths[0]]
return new Response(page(slug,g),{headers:{'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'}})
}}
function page(slug,g){
const title=slug?g[0]:'Scope creep calculator for agencies'
return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | ScopePencil</title><meta name="description" content="Calculate the margin impact of extra client work. Set your fee, draft an approval email and print a change order for free."><link rel="canonical" href="${base}/${slug}">
<meta property="og:title" content="${title} | ScopePencil"><meta property="og:description" content="What does one more revision cost? Quote it before you start.">
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f7f5;color:#152e2c;font:16px/1.5 system-ui,sans-serif}header{background:white;border-bottom:1px solid #dde3df}nav,main,footer{width:min(1100px,92%);margin:auto}nav,.row,.spread,footer{display:flex;align-items:center;gap:12px}nav,footer,.spread{justify-content:space-between}nav{height:76px}a{color:inherit;text-underline-offset:4px}.brand{text-decoration:none;font-size:22px;letter-spacing:-1px;font-weight:760;gap:9px}button,input,textarea,select{font:inherit;color:inherit}button,select{cursor:pointer}button{font-size:14px;font-weight:650;border:none;background:transparent;padding:10px 15px;border-radius:10px}button:hover{filter:brightness(.94);text-decoration:underline}.dark{background:#163e38;color:white}.outline{border:1px solid #ccd6d1;background:white}h1,h2,h3,p{margin:0}h1{font-size:clamp(34px,4vw,51px);letter-spacing:-.055em;line-height:1.13;font-weight:680}h2{font-size:21px;letter-spacing:-.7px}p,small,.sub{color:#536963}small,.sub{font-size:14px}.intro{margin:42px 0 28px;align-items:end}.intro p{margin-top:10px;font-size:17px}.grid{display:grid;grid-template-columns:1.13fr 1fr;gap:24px;align-items:start}.card,dialog{background:white;border:1px solid #dde3df;border-radius:20px;padding:28px;box-shadow:0 3px 8px #18302a06}.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}label{display:block;font-size:14px;font-weight:600;margin-top:16px}input,textarea,select{background:white;border:1px solid #cdd7d3;border-radius:9px;padding:10px 12px;font-size:16px;width:100%;min-width:0;font-weight:450;margin-top:6px}select{appearance:none;padding-right:33px;background:white url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='10'%3E%3Cpath d='M2 3l5 5 5-5' fill='none' stroke='%23142e2b' stroke-width='1.7'/%3E%3C/svg%3E") no-repeat right 12px center;width:auto;margin:0}textarea{resize:vertical}input:focus,textarea:focus,select:focus{outline:2px solid #3c9580;outline-offset:1px}hr{border:none;border-top:1px solid #e3e8e6;margin:24px 0 18px}.num{position:relative}.num span{position:absolute;top:17px;left:13px;color:#657972;font-weight:500}.num input{padding-left:47px}.result{background:#103c36;color:white;border:none;padding:30px}.result small,.result p{color:#c0d7cf}.eyebrow{font-size:13px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#c4ded5}#amount{font-size:clamp(42px,5vw,62px);letter-spacing:-.05em;line-height:1.35;font-weight:650;overflow-wrap:anywhere}.result hr{border-color:#39605a}.bar{height:9px;border-radius:6px;background:#345c55;margin:8px 0 16px;overflow:hidden}.bar div{height:100%;background:#bdf68c;border-radius:inherit;transition:width .25s}#b0{background:#8bb5ab}#b1{background:#ffb28c}.metric{font-size:14px}.metric b{font-variant-numeric:tabular-nums}.cta{background:#c2f88f;color:#143a2b;width:100%;padding:15px;font-size:16px;margin-top:22px}.result p{font-size:14px}.note{margin:16px auto;text-align:center;font-size:13px}.links{margin:32px auto}.links a{display:block;padding:13px 0;font-weight:550}.links p,details p,dialog p{margin-top:12px}summary{cursor:pointer;font-weight:600}details{padding:18px 0;border-bottom:1px solid #dbe2df}footer{padding:30px 0;font-size:14px}dialog{width:min(580px,94%);max-height:90dvh;color:inherit}dialog::backdrop{background:#001c19a8}dialog button.dark{padding:13px 18px;margin-top:14px}input[type=checkbox]{width:auto;margin-right:6px}.close{font-size:24px;padding:0 8px}#paper,[hidden]{display:none!important}#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);color:white;background:#142e2b;padding:10px 20px;border-radius:10px;z-index:10}#message{min-height:240px}#error,#status{color:#a52b19}button:disabled{opacity:.5;cursor:default}
@media(max-width:800px){.grid{grid-template-columns:1fr}.intro{margin:28px 0 18px;align-items:start;flex-direction:column}.card,dialog{padding:20px}.intro p{font-size:16px}nav{height:66px}.brand{font-size:19px}nav button{padding:9px}.row{gap:6px}.pair{gap:10px}.links .pair{display:block}.num input{padding-left:39px;padding-right:4px}footer{flex-wrap:wrap}#how{display:none}}
@media print{body{background:white;color:black}body>*{display:none!important}body #paper{display:block!important;white-space:pre-wrap;overflow-wrap:anywhere;padding:5%;font-size:12pt}dialog[open]{display:none!important}dialog::backdrop{background:transparent}}
</style></head><body>
<header><nav><a class="brand row" href="/"><svg width="34" height="34" viewBox="0 0 34 34"><rect width="34" height="34" rx="10" fill="#103c36"/><path fill="#c2f88f" d="M8 26l1-7L22 6l6 6-13 13z"/><path stroke="#103c36" stroke-width="2" d="M18 10l6 6M9 19l6 6"/></svg>ScopePencil</a><div class="row"><button id="how">How it works</button><button class="dark" id="pilot">Branded setup</button></div></nav></header>
<main><div class="spread intro"><div><h1>${slug?title:'Price the extra work.'}</h1><p>See what a client change does to your margin and draft a quote for approval.</p></div><button class="outline" id="reset">Reset example</button></div>
<div class="grid"><section class="card"><div class="spread"><h2>Original project</h2><select aria-label="Currency" id="currency">${['USD','INR','GBP','EUR','AUD','CAD','AED','SGD'].map(c=>'<option>'+c+'</option>').join('')}</select></div>
<div class="pair">${field('fee','Agreed fee',10000,true)}${field('baseCost','Delivery cost',6000,true)}</div>
<hr><h2>Change request</h2>
<label>Extra deliverable<input id="work" maxlength="120" value="${g[1]}"></label>
<div class="pair">${field('hours','Extra hours',g[3])}${field('rate','Cost per hour',g[4],true)}${field('extras','Other costs',0,true)}${field('target','Target margin (%)',40)}</div>
<p class="sub" style="margin-top:15px">Use your internal hourly cost. The target margin applies to the extra work only.</p>
<p id="error" role="alert"></p></section>
<div><section class="card result"><div class="eyebrow">Suggested change fee</div><div id="amount" aria-live="polite"></div><p id="total"></p><hr><h2>Project margin</h2>
${['Original project','If you absorb the cost','If you charge the fee'].map((v,i)=>'<div class="spread metric" style="margin-top:16px">'+v+'<b id="m'+i+'"></b></div><div class="bar"><div id="b'+i+'"></div></div>').join('')}
<p id="impact"></p><button class="cta" id="draft">Draft change order</button></section><p class="note">Free to use · Your project details stay in this tab</p></div></div>
<section class="links card"><h2>${slug?g[1]:'Try a different client request'}</h2>${slug?'<p>'+g[2]+'</p><p>'+g[6]+'</p>':''}<div class="pair">${paths.filter(p=>p!==slug).map(p=>'<a href="/'+p+'">'+guides[p][0]+'</a>').join('')}</div></section>
<details id="help"><summary>How do the numbers work?</summary><p>Extra cost = hours × internal hourly cost + other costs. We divide that by (1 − target margin as a decimal) and round up to the nearest cent. Project margin = (total fees − total costs) ÷ total fees. Bars show 0–100%, with losses shown numerically. Figures exclude taxes. Changing the currency relabels amounts without converting them.</p></details>
<details><summary>What gets saved?</summary><p>Your project figures and draft stay in this tab and disappear on reload. We count page opens and button actions by day and campaign without saving your quote or setting tracking cookies. If you request setup, the operator receives your studio name, email, campaign and request date for follow-up. Shared calculator links omit your inputs.</p></details>
<footer>ScopePencil <button class="outline" id="share">Copy calculator link</button><button class="outline" id="offer">Custom setup · $499 USD</button></footer></main>
<dialog id="quote"><div class="spread"><h2>Change order</h2><button aria-label="Close" class="close">×</button></div>
<div class="pair"><label>Your studio<input id="agency" placeholder="Studio name" maxlength="70"></label><label>Client / project<input id="client" placeholder="Client name" maxlength="90"></label></div>
<label>Scope and exclusions<textarea rows="3" id="scope" placeholder="Describe the extra work and what is excluded."></textarea></label>
<div class="pair"><label>Extra business days<input type="number" min="0" max="999" id="days" value="${g[5]}"></label><label>Quoted fee<input id="price" type="number" min="0" step=".01"></label></div>
<label>Approval email<textarea id="message" readonly></textarea></label><div class="spread"><button class="dark" id="copy">Copy email</button><button class="outline" id="print">Print / Save PDF</button></div><p class="sub" id="feedback" role="status"></p></dialog>
<dialog id="lead"><div class="spread"><h2>Branded setup</h2><button aria-label="Close" class="close">×</button></div>
<p>Get a standalone calculator for your studio with your logo, default rates, three project presets and a branded print layout.</p><p><strong>Proposed pilot price · US$499 one time</strong></p><p class="sub">Request availability and a scope review. No payment or commitment here. Hosting is excluded.</p>
<form id="ask"><label>Studio name<input name="studio" required maxlength="80" pattern=".*\\S.*"></label><label>Work email<input type="email" name="email" required maxlength="254" pattern=".+@.+[.].+"></label><input name="website" hidden tabindex="-1" autocomplete="off"><label><input type="checkbox" required>I agree to be contacted about this setup.</label><button class="dark">Request setup</button></form><p id="status" role="status"></p></dialog>
<div id="paper"></div><div id="toast" hidden role="status"></div>
<script>const calc=${calc.toString()};(${clientApp.toString()})()</script></body></html>`
}
function field(id,title,value,money=false){return '<label>'+title+'<div class="num">'+(money?'<span class="unit">$</span>':'')+'<input id="'+id+'" type="number" step="any" min="0" value="'+value+'"></div></label>'}
function clientApp(){
const $=id=>document.getElementById(id),source=new URLSearchParams(location.search).get('via')||location.pathname.slice(1)||'direct'
const send=(path,obj)=>fetch('/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...obj,source}),keepalive:true})
const event=action=>send('event',{action}).catch(()=>{})
event('open')
let result,edited=false,timer
const val=id=>$(id).valueAsNumber
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:$('currency').value,minimumFractionDigits:0,maximumFractionDigits:2}).format(n)
function update(){
 const args=['fee','baseCost','target','hours','rate','extras'].map(val)
 const [f,c,m,h,r,e]=args
 const ok=args.every(n=>Number.isFinite(n)&&n>=0&&n<=1e9&&Math.abs(n*100-Math.round(n*100))<.0001)&&f>0&&m<100&&h*r+e<=1e9&&$('work').value.trim()
 document.querySelectorAll('.unit').forEach(x=>x.textContent=({USD:'$',GBP:'£',EUR:'€',INR:'₹',AUD:'A$',CAD:'C$',SGD:'S$',AED:'AED'})[$('currency').value])
 $('error').textContent=ok?'':'Enter a deliverable, positive fee, margin from 0 to 99.99% and nonnegative values up to 1 billion with at most two decimals.'
 $('draft').disabled=!ok
 result=ok?calc(...args):null
 $('amount').textContent=ok?money(result.fee):'—'
 $('total').textContent=ok?money(f+result.fee)+' revised project fee':'Check your inputs'
 $('impact').textContent=ok?'Absorbing this request costs '+money(result.cost)+' in project profit.':''
 ;[result?.before,result?.free,result?.paid].forEach((v,i)=>{
 $('m'+i).textContent=ok?v.toFixed(1)+'%':'—'
 $('b'+i).style.width=(ok?Math.max(0,Math.min(v,100)):0)+'%'
 })
}
document.querySelectorAll('main input,main select').forEach(x=>x.oninput=()=>{update();if(!edited){edited=true;event('edit')}})
update()
$('reset').onclick=()=>location.reload()
$('how').onclick=()=>{$('help').open=true;$('help').scrollIntoView({behavior:'smooth'})}
document.querySelectorAll('.close').forEach(x=>x.onclick=()=>x.closest('dialog').close())
function build(){
 const read=id=>$(id).value.trim()
 const p=val('price'),d=val('days'),valid=Number.isInteger(d)&&d>=0&&d<=999&&Number.isFinite(p)&&p>=0&&p<=1e12&&$('price').validity.valid
 $('copy').disabled=$('print').disabled=!valid
 $('feedback').textContent=valid?'Review the fee and timeline before sharing.':'Use whole days from 0 to 999 and a nonnegative fee with up to two decimals.'
 if(!valid){$('message').value='';return}
 const body=[read('work'),read('scope'),'Additional fee: '+money(p)+' '+$('currency').value,'Revised project fee: '+money(val('fee')+p)+' '+$('currency').value,'Schedule: '+(d?'Extend by '+d+' business day'+(d===1?'':'s')+' after approval.':'No change.'),'All other agreed terms remain unchanged.'].filter(Boolean).join('\n\n')
 $('message').value='Subject: Change approval — '+read('work')+'\n\nHi '+(read('client')||'there')+',\n\nHere’s the proposed update to our agreed scope.\n\n'+body+'\n\nPlease reply “Approved” to confirm the scope, fee and timing before we begin.\n\nThanks'+(read('agency')?',\n'+read('agency'):'')
 $('paper').textContent=['CHANGE ORDER',new Date().toLocaleDateString('en-GB'),read('agency'),read('client'),body,'Approved by ____________________    Date __________'].filter(Boolean).join('\n\n')
}
$('draft').onclick=()=>{$('price').value=result.fee;build();$('quote').showModal();event('draft')}
$('quote').oninput=build
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('message').value);$('feedback').textContent='Email copied.';event('export')}catch{$('message').select();$('feedback').textContent='Copy the selected email manually.'}}
$('print').onclick=()=>{event('export');$('quote').close();window.print();$('quote').showModal()}
$('share').onclick=async()=>{
const link=location.origin+location.pathname+'?via=share'
try{await navigator.clipboard.writeText(link);$('toast').hidden=false;$('toast').textContent='Calculator link copied';clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2500);event('share')}catch{prompt('Copy this link',link)}
}
$('pilot').onclick=$('offer').onclick=()=>{$('lead').showModal();event('offer')}
$('ask').onsubmit=async e=>{
 e.preventDefault();const btn=$('ask').querySelector('button');btn.disabled=true
 try{let res=await send('interest',{...Object.fromEntries(new FormData($('ask'))),consent:true})
 if(res.status!==204)throw Error()
 $('ask').hidden=true;$('status').style.color='#165540';$('status').textContent='Request received. No payment has been taken.'
 }catch{$('status').textContent='Could not save your request. Check your details and try again.';btn.disabled=false}
}
}
