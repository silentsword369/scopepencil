import app from '../worker/index.js'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_requests.sql','utf8'))
const DB={prepare:q=>({bind:(...args)=>({run:()=>db.prepare(q).run(...args)})})}
const call=(path,b)=>app.fetch(new Request('https://example.org/'+path,b?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}:{}),{DB})
let html=await(await call('')).text()
const script=html.split('<script>')[1].split('</script>')[0]
new Function(script)
const calc=new Function(script.split(';(function clientApp')[0]+';return calc')()
assert.deepEqual(calc(10000,6000,40,8,75,0),{cost:600,fee:1000,before:40,free:34,paid:40})
assert.equal(calc(100,90,33,1,10,0).fee,14.93)
assert.equal(calc(100,90,0,1,10,20).free,-20)
for(let route of html.matchAll(/href="\/(.*?)"/g))assert.equal((await call(route[1])).status,200)
let lead={studio:'Test',email:'test@example.org',consent:true}
for(let i=0;i<2;i++){
 assert.equal((await call('interest',lead)).status,204)
 assert.equal((await call('event',{action:'draft'})).status,204)
}
assert.equal((await call('interest',{...lead,consent:false})).status,400)
assert.equal((await call('interest',{...lead,email:'invalid'})).status,400)
assert.equal(db.prepare('select count(*) n from inquiries').get().n,1)
assert.equal(db.prepare('select events from activity').get().events,2)
assert.equal((await call('inquiries')).status,404)
console.log('Quote, routes, consent, de-duplication, events and private records passed')
