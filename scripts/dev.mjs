import app from '../worker/index.js'
import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
let db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_requests.sql','utf8'))
const DB={prepare:q=>({bind:(...args)=>({run:()=>db.prepare(q).run(...args)})})}
createServer(async(req,res)=>{
let data='';for await(const chunk of req)data+=chunk
let r=await app.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,body:data||undefined}),{DB})
res.writeHead(r.status,Object.fromEntries(r.headers)); res.end(await r.text())
}).listen(Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||3000,'0.0.0.0')
