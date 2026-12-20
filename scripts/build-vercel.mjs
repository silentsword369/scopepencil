import app from '../worker/index.js'
import { mkdir,writeFile,rm } from 'node:fs/promises'
import assert from 'node:assert/strict'
const origin='https://scopepencil.ivorysunbird128.chatgpt.site'
const output='vercel-dist'
await rm(output,{recursive:true,force:true})
await mkdir(output,{recursive:true})
const sitemap=await app.fetch(new Request(origin+'/sitemap.xml'),{})
assert.equal(sitemap.status,200)
const xml=await sitemap.text()
const routes=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]).pathname)
assert.equal(routes.length,5)
for(const path of routes){
  const res=await app.fetch(new Request(origin+path),{})
  assert.equal(res.status,200)
  await writeFile(output+(path==='/'?'/index.html':path+'.html'),await res.text())
}
await writeFile(output+'/sitemap.xml',xml)
await writeFile(output+'/robots.txt',await (await app.fetch(new Request(origin+'/robots.txt'),{})).text())
await writeFile(output+'/404.html','<!doctype html><html lang="en"><title>Not found | ScopePencil</title><h1>Page not found</h1><a href="/">Return to ScopePencil</a></html>')
console.log('Generated '+routes.length+' pages; canonical links point to the original live site.')
