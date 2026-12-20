// Build one offline edition from client-supplied settings. Never commit input files.
import app from '../worker/index.js'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const [config,out]=process.argv.slice(2)
const {name,logo,rate,margin,presets,currency}=JSON.parse(readFileSync(config,'utf8'))
assert(typeof name==='string'&&name.length>0&&name.length<65)
assert(['USD','INR','GBP','EUR','AUD','CAD','AED','SGD'].includes(currency))
assert(rate>0&&rate<=1e6&&Number.isFinite(rate)&&margin>=0&&margin<100&&Number.isFinite(margin))
assert(presets.length===3&&presets.every(x=>typeof x.title==='string'&&x.title.length<=120&&x.hours>0&&x.hours<=1000&&Number.isFinite(x.hours)))
const png=readFileSync(logo)
assert(png.length<1000000&&png.subarray(1,4).toString()==='PNG')
const img='<img alt="" style="max-height:42px;max-width:108px" src="data:image/png;base64,'+png.toString('base64')+'">'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll('$','&#36;')
const options=presets.map(x=>'<option data-h="'+x.hours+'">'+esc(x.title)+'</option>').join('')
let html=await(await app.fetch(new Request('https://localhost/'))).text()
html=html.replace(/<svg.*?<\/svg>ScopePencil/,img+esc(name)).replace('href="/"','href="#"').replace(/<section class="links.*?<\/section>/s,'').replace(/<details><summary>What gets saved.*?<\/footer>/s,'').replace(/<meta name="description".*?<style>/s,'<style>').replace(/<title>.*?<\/title>/,'<title>'+esc(name)+' change calculator</title>').replace(/const send=.*\n.*const event=.*\n/,'const event=()=>{}\n').replace('<button class="dark" id="pilot"','<button hidden class="dark" id="pilot"').replace('<h2>Change request</h2>','<h2>Change request</h2><label>Preset <select id="presets">'+options+'</select></label>').replace('<div id="paper"></div>','<div id="paper">'+img+'<div id="printbody"></div></div>').replace("$('paper').textContent","$('printbody').textContent").replace("event('open')",`
$('agency').value=document.querySelector('.brand').textContent
$('currency').value='${currency}'
$('rate').value=${rate}
$('target').value=${margin}
const preset=()=>{const item=$('presets').selectedOptions[0];$('work').value=item.textContent;$('hours').value=item.dataset.h}
preset()
$('presets').onchange=()=>{preset();update()}
`).replace(/\$\('share'\).onclick=.*?\n}\n}\)\(\)/s,'})()').replace(/<dialog id="lead".*?<\/dialog>/s,'')
new Function(html.split('<script>')[1].split('</script>')[0])
assert(!html.includes('fetch(')&&!html.includes('send('))
writeFileSync(out,html,{flag:'wx'})
