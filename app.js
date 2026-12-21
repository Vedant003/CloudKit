const $=q=>document.querySelector(q),main=$('main'),q=$('#query')
const paths={
brand:'M6 19a5 5 0 0 1-1-9.9A7 7 0 0 1 18.6 8 5.5 5.5 0 0 1 18 19H6Z M8 11l3 3-3 2m5 0h3',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
moon:'M21 14A9 9 0 0 1 10 3a9 9 0 0 0 11 11Z',
Favorites:'M12 2.5l3 6 6.8 1-4.9 4.8 1.1 6.8-6-3.2-6 3.2 1.1-6.8-4.9-4.8 6.8-1Z',
'All tools':'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
Networking:'M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM12 8v4M5 16v-4h14v4',
Operations:'M2 12h5l3-9 4 18 3-9h5',
Utilities:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
dns:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
cron:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
logs:'M13 21H5V3h10l4 4v4m-5-8v5h5M8 11h4m-4 4h2m9 1a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0m-1 2.5 3 3',
json:'M9 3H7q-2 0-2 3v3q0 3-3 3 3 0 3 3v3q0 3 2 3h2M15 3h2q2 0 2 3v3q0 3 3 3-3 0-3 3v3q0 3-2 3h-2',
time:'M3 10a9 9 0 1 1 2 8M3 4v6h6m3-3v5l3 2',
chmod:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
base:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
ports:'M4 4h16v16H4zM8 8v4h2v4h4v-4h2V8Z'}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const tools=[
['cidr','CIDR Calculator','Calculate subnet masks, IP ranges and usable hosts for IPv4 networks.',1,'46dafa','subnet azure vnet'],
['dns','DNS Lookup','Query DNS records for any public domain, including A, MX and TXT.',1,'ac90ff','cname ns soa aaaa'],
['cron','Cron Generator','Build cron expressions and preview upcoming run times.',2,'ffb958','schedule linux'],
['logs','Log Analyzer','Find errors and warnings in large log files or pasted text.',2,'ff798d','debug exceptions'],
['json','JSON Formatter','Format, validate and minify JSON for easier debugging.',3,'48dfac','pretty print'],
['time','Timestamp Converter','Convert Unix timestamps to UTC and local date and time.',3,'689fff','epoch ist'],
['chmod','Chmod Calculator','Build Linux file permissions in octal and symbolic notation.',2,'ed8bfa','linux permissions'],
['base','Base64 Encoder','Encode and decode UTF-8 text with Base64.',3,'55d9cc','decoder'],
['ports','Port Reference','Look up common services, port numbers and protocols.',1,'ff9966','ssh tcp udp https']]
const cats=['All tools','Networking','Operations','Utilities','Favorites']
let tab=0,fav=JSON.parse(localStorage.favorites||'[]'),worker
$('#brand').innerHTML=icon('brand')+'CloudKit'
$('#lens').innerHTML=icon('search')
function theme(){document.body.classList.toggle('light',localStorage.mode==='light');$('#theme').innerHTML=icon(localStorage.mode==='light'?'moon':'sun')}
$('#theme').onclick=()=>{localStorage.mode=localStorage.mode==='light'?'dark':'light';theme()};theme()
const badge=id=>`<span class=ico>${icon(id==='cidr'?'Networking':id)}</span>`
function home(){
worker?.terminate()
main.innerHTML=`<div class=hero><div><h1>Cloud Engineer Toolkit</h1><p>Everyday tools for networking, automation and troubleshooting.</p></div></div><nav>${cats.map((c,i)=>`<button class="${i===tab?'active':''}">${icon(c)}${c}</button>`).join('')}</nav><div class=grid></div>`
document.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{tab=i;q.value='';home()})
$('.grid').innerHTML=tools.filter(t=>(!tab||tab===t[3]||tab===4&&fav.includes(t[0]))&&t.join(' ').toLowerCase().includes(q.value.trim().toLowerCase())).map(([id,n,d,c,color])=>`<article style="--t:#${color}"><a href="#${id}">${badge(id)}<h2>${n}</h2><p>${d}</p></a><button title="Favorite ${n}" aria-pressed="${fav.includes(id)}" data-id="${id}" class="star ${fav.includes(id)?'marked':''}">${icon('Favorites')}</button></article>`).join('')||`<p>${tab===4?'Star a tool to save it here.':'No tools found. Try a different search.'}</p>`
document.querySelectorAll('.star').forEach(b=>b.onclick=()=>{let id=b.dataset.id;fav=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];localStorage.favorites=JSON.stringify(fav);home()})
}
q.oninput=()=>{tab=0;if(location.hash)history.pushState(null,'',location.pathname);home()}
q.onkeydown=e=>{if(e.key==='Enter')$('.grid a')?.click();if(e.key==='Escape'){q.value='';q.blur();if(!location.hash)home()}}
onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q.focus();q.select()}}
function output(s,error=false){$('#result').textContent=s;$('#result').className=error?'err':'';$('#copy').hidden=!s||error}
function setup(html,run,auto=true){
$('.panel').innerHTML=html+'<pre id=result aria-live=polite></pre><button hidden id=copy class=btn>Copy result</button>'
$('#copy').onclick=async e=>{let b=e.currentTarget;try{await navigator.clipboard.writeText($('#result').textContent);b.textContent='Copied'}catch{b.textContent='Select and copy manually'}setTimeout(()=>b.textContent='Copy result',1800)}
const go=async()=>{try{await run()}catch(e){output(e.message,true)}}
if($('#go'))$('#go').onclick=go
if(auto){$('.panel').oninput=go;go()}
}
function check(ok,msg){if(!ok)throw Error(msg)}
const value=id=>$('#'+id).value
const pages={}
pages.cidr=()=>setup('<div class=row><label>IPv4 address / prefix<input id=ip value="10.0.1.15/24"></label></div>',()=>{
let m=value('ip').trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/)
check(m&&m.slice(1,5).every(x=>+x<=255)&&m[5]<=32,'Enter an IPv4 address with prefix 0–32, like 10.1.0.0/16')
let p=+m[5],size=2**(32-p),n=Math.floor(m.slice(1,5).reduce((a,x)=>a*256+Number(x),0)/size)*size,end=n+size-1,off=+(p<31)
const ip=x=>[24,16,8,0].map(k=>x>>>k&255).join('.')
output(`Network          ${ip(n)}/${p}
Subnet mask      ${ip(2**32-size)}
Wildcard mask    ${ip(size-1)}
Broadcast        ${off?ip(end):'N/A'}
Host range       ${ip(n+off)} – ${ip(end-off)}
Total addresses  ${size.toLocaleString()}
Usable hosts     ${(size-2*off).toLocaleString()}${p===31?' (point-to-point)':p===32?' (single address)':''}

Azure subnet     ${p>=2&&p<=29?(size-5).toLocaleString()+' usable IPs  •  '+ip(n+4)+' – '+ip(end-1):'Outside /2 – /29'}`)
})
pages.dns=()=>{
setup(`<p>Queries go to Google Public DNS. Use public names only.</p><div class=row><input aria-label=Domain id=domain placeholder="example.com"><select aria-label="Record type" id=type>${'A AAAA CNAME MX NS TXT SOA CAA SRV PTR'.split(' ').map(t=>'<option>'+t+'</option>').join('')}</select><button class="btn primary" id=go>Look up</button></div>`,async()=>{
let name=value('domain').trim().replace(/\.$/,'')
check(name.length<=253&&name.split('.').every(l=>/^[a-z0-9_-]{1,63}$/i.test(l)),'Enter a DNS name without a protocol or path.')
let button=$('#go'),target=$('#result'),type=value('type')
button.disabled=true;output('Looking up…')
try{
let r=await fetch('https://dns.google/resolve?name='+encodeURIComponent(name)+'&type='+type,{signal:AbortSignal.timeout(10000)})
check(r.ok,'DNS service unavailable')
let data=await r.json()
if(target!==$('#result'))return
check(!data.Status,data.Status===3?'Domain does not exist.':'DNS response code '+data.Status)
output(data.Answer?.map(a=>a.name+'   TTL '+a.TTL+'s   '+({1:'A',2:'NS',5:'CNAME',6:'SOA',12:'PTR',15:'MX',16:'TXT',28:'AAAA',33:'SRV',257:'CAA'}[a.type]||a.type)+'   '+a.data).join('\n')||'No '+type+' records returned.')
}catch(e){if(target===$('#result'))output(e.name==='TypeError'?'Cannot reach Google Public DNS. Check your network.':e.message,true)}finally{button.disabled=false}
},false)
$('#domain').onkeydown=e=>{if(e.key==='Enter')$('#go').click()}
}
pages.cron=()=>{
const fields=['Minute','Hour','Day','Month','Weekday'],presets=['*/15 * * * *','0 * * * *','0 0 * * *','0 9 * * 1-5','0 0 1 * *']
setup(`<div class=row>${['Every 15 min','Hourly','Daily','Weekdays 9 AM','Monthly'].map((x,i)=>`<button class=btn data-p=${i}>${x}</button>`).join('')}</div><div class=row>${fields.map((x,i)=>`<label>${x}<input id=f${i} value="${presets[0].split(' ')[i]}"></label>`).join('')}</div><p>Five-field Unix cron in UTC. Use numbers, * or */n, ranges and lists. Sunday = 0 or 7.</p>`,()=>{
let raw=fields.map((_,i)=>value('f'+i).trim())
let [min,hr,day,mo,dow]=raw.map((x,i)=>{
let low=i===2||i===3?1:0,high=[59,23,31,12,7][i],set=new Set
for(let part of x.split(',')){
let m=part.match(/^(\*|\d+)(?:-(\d+))?(?:\/(\d+))?$/),msg='Check '+fields[i]+' ('+low+'–'+high+')'
check(m&&!(m[1]==='*'&&m[2])&&(!m[3]||m[1]==='*'||m[2]),msg)
let a=m[1]==='*'?low:+m[1],b=m[1]==='*'?high:+(m[2]||m[1]),s=+(m[3]||1)
check(a>=low&&a<=b&&b<=high&&s>0&&s<=high+1,msg)
for(let j=a;j<=b;j+=s)set.add(j)
}return [...set].sort((a,b)=>a-b)
})
let now=Date.now(),runs=[]
outer:for(let t=Math.floor(now/86400000)*86400000;t<now+40*366*86400000;t+=86400000){
let d=new Date(t),a=day.includes(d.getUTCDate()),b=dow.includes(d.getUTCDay())||(!d.getUTCDay()&&dow.includes(7))
if(!mo.includes(d.getUTCMonth()+1)||!(raw[2].startsWith('*')||raw[4].startsWith('*')?a&&b:a||b))continue
for(let h of hr)for(let m of min){let r=t+(60*h+m)*60000;if(r>now)runs.push(new Date(r).toISOString().slice(0,16).replace('T',' '));if(runs.length===5)break outer}
}
output(raw.join(' ')+'\n\nNext runs (UTC)\n'+(runs.join('\n')||'No matching date in 40 years.'))
})
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{presets[b.dataset.p].split(' ').forEach((x,i)=>$('#f'+i).value=x);$('.panel').oninput()})
let b=document.createElement('button');b.className='btn';b.textContent='Copy expression';b.onclick=async()=>{if($('#result').className==='err')return;try{await navigator.clipboard.writeText($('#result').textContent.split('\n')[0]);b.textContent='Copied'}catch{b.textContent='Copy manually'}setTimeout(()=>b.textContent='Copy expression',1500)};$('.panel').insertBefore(b,$('#result'))
}
for(let id of ['json','base'])pages[id]=()=>{
let json=id==='json'
setup(`<textarea aria-label="Input text" id=src placeholder="Paste ${json?'JSON':'text or Base64'} here" spellcheck=false></textarea><div class=row><button id=go class="btn primary">${json?'Format':'Encode'}</button><button class=btn id=second>${json?'Minify':'Decode'}</button><button class=btn id=clear>Clear</button></div>`,()=>convert(false),false)
function convert(reverse){
let s=value('src')
if(json){
JSON.parse(s)
let level=0,str=false,slash=false,out='',prev=''
const line=()=>'\n'+'  '.repeat(level)
for(let c of s){
if(str){out+=c;if(!slash&&c==='"')str=false;slash=!slash&&c==='\\';continue}
if(/\s/.test(c))continue
if(c==='"')str=true
if(!reverse){
if(']}'.includes(c)){level--;if(!'[{'.includes(prev))out+=line()}
else if('[{,'.includes(prev)&&prev)out+=line()
if('[{'.includes(c))level++
}
out+=c===':'&&!reverse?': ':c;prev=c
}output(out)
}else if(reverse)output(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))))
else {let bytes=new TextEncoder().encode(s),raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));output(btoa(raw))}
}
$('#second').onclick=()=>{try{convert(true)}catch(e){output(e.message,true)}}
$('#clear').onclick=()=>{$('#src').value='';output('')}
}
pages.time=()=>{
setup(`<div class=row><input aria-label="Unix time or ISO date" id=stamp value="${Date.now()}"><select aria-label=Unit id=unit><option>Milliseconds</option><option>Seconds</option><option>ISO date</option></select><button id=now class=btn>Now</button></div><p>Include Z or a time zone offset in ISO dates.</p>`,()=>{
let x=value('stamp').trim(),unit=value('unit')
check(unit==='ISO date'?/^\d{4}-\d\d-\d\dT.*(Z|[+-]\d\d:\d\d)$/i.test(x):/^-?\d+(\.\d+)?$/.test(x),'Check your input and selected format.')
let d=new Date(unit==='ISO date'?x:+x*(unit==='Seconds'?1000:1))
output('UTC        '+d.toISOString()+'\nLocal      '+d.toString()+'\nIndia      '+d.toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST\nSeconds    '+d.getTime()/1000+'\nMillis     '+d.getTime())
})
$('#now').onclick=()=>{$('#unit').selectedIndex=0;$('#stamp').value=Date.now();$('.panel').oninput()}
}
pages.chmod=()=>{
setup('<label>Octal mode<input id=mode maxlength=3 value=755></label>'+['Owner','Group','Others'].map(x=>`<div class=row><b style="width:70px">${x}</b>${['Read','Write','Execute'].map(y=>`<label><input type=checkbox> ${y}</label>`).join('')}</div>`).join(''),()=>{
let x=value('mode');check(/^[0-7]{3}$/.test(x),'Enter three digits from 0 to 7.')
let bits=parseInt(x,8).toString(2).padStart(9,'0')
document.querySelectorAll('[type=checkbox]').forEach((c,i)=>c.checked=bits[i]==='1')
output([...bits].map((b,i)=>+b?'rwx'[i%3]:'-').join('')+'\nchmod '+x+' filename')
})
document.querySelectorAll('[type=checkbox]').forEach(c=>c.oninput=()=>{$('#mode').value=parseInt([...document.querySelectorAll('[type=checkbox]')].map(b=>+b.checked).join(''),2).toString(8).padStart(3,'0')})
}
pages.ports=()=>setup('<input id=port placeholder="Search SSH or 22" aria-label="Search ports">',()=>output(`20-21 TCP  FTP
22 TCP  SSH / SFTP
23 TCP  Telnet
25 TCP  SMTP
53 UDP/TCP  DNS
67-68 UDP  DHCP
80 TCP  HTTP
88 UDP/TCP  Kerberos
110 TCP  POP3
123 UDP  NTP
143 TCP  IMAP
161-162 UDP  SNMP
389 TCP/UDP  LDAP
443 TCP/UDP  HTTPS / HTTP3
445 TCP  SMB
465 TCP  SMTPS
500 UDP  IKE
514 UDP  Syslog
587 TCP  SMTP submission
636 TCP  LDAPS
993 TCP  IMAPS
995 TCP  POP3S
1433 TCP  SQL Server
1521 TCP  Oracle
2049 TCP  NFS
3306 TCP  MySQL
3389 TCP/UDP  RDP
5432 TCP  PostgreSQL
5672 TCP  AMQP
5985 TCP  WinRM HTTP
5986 TCP  WinRM HTTPS
6379 TCP  Redis
6443 TCP  Kubernetes API
8080 TCP  Alternate HTTP
8443 TCP  Alternate HTTPS
9200 TCP  Elasticsearch
10250 TCP  Kubelet
27017 TCP  MongoDB`.split('\n').filter(x=>x.toLowerCase().includes(value('port').trim().toLowerCase())).join('\n')||'No matching service'))

pages.logs=()=>{
setup(`<p>Processed locally in your browser. Choose a plain UTF-8 log file or paste text below.</p>
<div class=row><input type=file aria-label="Select log file" id=file><button class=btn id=sample>Try sample</button></div>
<textarea id=src aria-label="Log text" placeholder="Paste log lines here…" spellcheck=false></textarea>
<div class=row><input id=term aria-label="Filter messages" placeholder="Optional keyword filter"><button id=go class="btn primary">Analyze logs</button><button class=btn id=stop hidden>Cancel</button><button class=btn id=clear>Clear</button></div>
<progress hidden max=1></progress><p id=summary></p><div class=row id=filters hidden><select id=severity aria-label=Severity><option>All findings</option><option>Errors</option><option>Warnings</option></select><button class=btn id=save>Download report</button></div>
<p>Matches severity keywords and common HTTP 5xx formats. Shows the first 200 matches per severity, up to 1,000 characters each. Only the first 65,536 characters of each line are scanned.</p>`,()=>{
const file=$('#file').files[0]||new Blob([value('src')])
check(file.size,'Select a file or paste log text first.')
reset()
worker=new Worker('logs.js')
busy(true)
worker.onmessage=({data:d})=>{
if(d.progress!=null){$('progress').value=d.progress;$('#summary').textContent='Analyzing… '+Math.floor(d.progress*100)+'%';return}
busy(false)
if(d.error)return output(d.error,true)
let summary=`${d.n.toLocaleString()} lines  •  ${d.e} error${d.e===1?"":"s"}  •  ${d.w} warning${d.w===1?"":"s"}  •  ${d.hits} matches`+(d.long?'  •  '+d.long+' long lines truncated':'')
$('#summary').textContent=summary;$('#filters').hidden=false
let show=()=>{let i=$('#severity').selectedIndex;output([i!==2&&d.errors.length?'ERRORS\n'+d.errors.join('\n'):'',i!==1&&d.warnings.length?'WARNINGS\n'+d.warnings.join('\n'):''].filter(Boolean).join('\n\n')||'No matching findings.')}
$('#severity').onchange=show;show()
$('#save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([summary+'\n\n'+$('#result').textContent],{type:'text/plain'}));a.download='log-report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
}
worker.onerror=()=>{busy(false);output('Could not process this file. Run CloudKit over HTTP or HTTPS.',true)}
worker.postMessage({file,term:value('term').trim().toLowerCase()})
},false)
function busy(x){$('progress').hidden=$('#stop').hidden=!x;$('#go').disabled=x;if(!x)worker?.terminate()}
function reset(){busy(false);$('progress').value=0;$('#filters').hidden=true;$('#summary').textContent='';output('');$('#severity').selectedIndex=0;$('#severity').onchange=$('#save').onclick=null}
$('#stop').onclick=reset
$('#file').onchange=()=>{reset();$('#src').value=''}
$('#src').oninput=()=>{reset();$('#file').value=''}
$('#term').oninput=reset
$('#clear').onclick=()=>{reset();$('#src').value=$('#file').value=$('#term').value=''}
$('#sample').onclick=()=>{$('#clear').click();$('#src').value='12:01 INFO Starting API\n12:02 WARN High memory usage\n12:03 ERROR Database connection refused\n12:04 "GET /health HTTP/1.1" 503';$('#go').click()}
}
function route(){
worker?.terminate()
let t=tools.find(x=>'#'+x[0]===location.hash)
if(!t)return home()
q.value=''
let [id,name,desc,,color]=t
main.innerHTML=`<a class=back href="#">← Back to tools</a><div class=row style="--t:#${color}">${badge(id)}<h1>${name}</h1></div><p>${desc}</p><div class=panel></div>`
pages[id]();scrollTo(0,0)
}
onhashchange=route;route()
