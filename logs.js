onmessage=async({data:{file,term}})=>{
try{
const size=1048576,decoder=new TextDecoder(),errors=[],warnings=[]
let carry='',n=0,e=0,w=0,hits=0,long=0
function classify(line){
 n++
 if(line.length>65536){long++;line=line.slice(0,65536)}
 const error=/\b(?:err(?:or)?s?|fatal|panic|critical|crit|failed|failure|severe|emerg|alert|traceback|\w*exception|[a-z]+error|segfault|oomkilled)\b|(?:HTTP\/[\d.]+["']?\s+|["']?status(?:_code)?["']?\s*[:=]\s*["']?)5\d\d\b/i.test(line)
 if(!error&&!/\bwarn(?:ing)?s?\b/i.test(line))return
 if(error)e++;else w++
 if(term&&!line.toLowerCase().includes(term))return
 hits++
 const list=error?errors:warnings
 if(list.length<200)list.push('#'+n+'  '+line.slice(0,1000)+(line.length>1000?'…':''))
}
let last=0
for(let start=0;start<file.size;start+=size){
 let chunk=decoder.decode(await file.slice(start,start+size).arrayBuffer(),{stream:start+size<file.size})
 let rows=(carry+chunk).split(/\r?\n/)
 carry=rows.pop().slice(0,65537)
 for(let line of rows)classify(line)
 if(Date.now()-last>120){postMessage({progress:Math.min(.999,(start+size)/file.size)});last=Date.now()}
}
if(carry)classify(carry)
postMessage({n,e,w,hits,long,errors,warnings})
}catch(err){postMessage({error:err.message})}
}
