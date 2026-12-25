const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,w,s,extra]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.goto(`http://127.0.0.1:8766/${['room','people','meet','more'].includes(w)?w:'bake'}.html?w=${w}&s=${s}`);await p.waitForFunction('window.READY',null,{timeout:280000});console.log(w,await p.evaluate(()=>[MS|0,document.title,Object.keys(window.L)]));
const names=await p.evaluate(()=>Object.keys(L).filter(k=>L[k]&&L[k].canvas));
for(const k of names){const u=await p.evaluate(async k=>{const bl=await new Promise(r=>L[k].canvas.toBlob(r,'image/png'));const f=new FileReader();return await new Promise(r=>{f.onload=()=>r(f.result);f.readAsDataURL(bl)})},k);fs.writeFileSync(`${__dirname}/baked/${w}_${k}.png`,Buffer.from(u.split(',')[1],'base64'))}
await b.close()})()
