const {spawn}=require('child_process'),fs=require('fs');
const [mode,name,out]=process.argv.slice(2); // mode cover|video
const port=9333+Math.floor(Math.random()*500);
const chrome=spawn(process.env.CHROME,['--headless=new','--disable-gpu','--hide-scrollbars','--autoplay-policy=no-user-gesture-required','--remote-debugging-port='+port,'--user-data-dir='+require('os').tmpdir()+'/portadas-'+port,'about:blank']);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let page;for(let i=0;i<40&&!page;i++){await wait(500);try{page=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page');}catch{}}
 const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)pend[m.id](m);};
 const send=(method,params={})=>new Promise(r=>{pend[++id]=r;ws.send(JSON.stringify({id,method,params}));});
 const base='http://127.0.0.1:5050/';
 if(mode==='cover'){
  await send('Emulation.setDeviceMetricsOverride',{width:1600,height:800,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:base+'cover.html?p='+encodeURIComponent(name)});
  for(let i=0;i<40;i++){await wait(300);const r=await send('Runtime.evaluate',{expression:'document.title'});if(r.result.result.value==='ready')break;}
  await wait(300);
  fs.writeFileSync(out,Buffer.from((await send('Page.captureScreenshot',{format:'png'})).result.data,'base64'));
 }else{
  await send('Page.navigate',{url:base+'video.html'});await wait(1500);
  const r=await send('Runtime.evaluate',{expression:`run(${JSON.stringify(name)})`,awaitPromise:true,returnByValue:true});
  if(r.result.exceptionDetails)console.log(JSON.stringify(r.result.exceptionDetails).slice(0,500));
  else fs.writeFileSync(out,Buffer.from(r.result.result.value,'base64'));
 }
 console.log('ok',out);ws.close();chrome.kill();process.exit(0);
})();
