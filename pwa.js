(()=>{
const CACHE="wtue611-pwa-1", files=["./wtue611-ch-00.json.gz","./wtue611-ch-01.json.gz","./wtue611-ch-02.json.gz","./wtue611-ch-03.json.gz","./wtue611-ch-04.json.gz","./wtue611-ch-05.json.gz","./wtue611-ch-06.json.gz","./wtue611-ch-07.json.gz","./wtue611-ch-08.json.gz","./wtue611-ch-09.json.gz","./wtue611-ch-10.json.gz","./wtue611-ch-11.json.gz","./wtue611-ch-12.json.gz","./wtue611-ch-13.json.gz","./wtue611-ch-14.json.gz","./wtue611-ch-15.json.gz","./wtue611-ch-16.json.gz","./wtue611-ch-17.json.gz","./wtue611-ch-18.json.gz","./wtue611-ch-19.json.gz","./wtue611-suchindex.json.gz"], total=19066333;
const offline=document.getElementById('pwa-save'), install=document.getElementById('pwa-install'), status=document.getElementById('pwa-status');
let promptEvent=null, busy=false;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();promptEvent=event;install.hidden=false;});
window.addEventListener('appinstalled',()=>{promptEvent=null;install.hidden=true;status.textContent='App installiert.';});
install.addEventListener('click',async()=>{if(!promptEvent)return;const choice=promptEvent;promptEvent=null;install.hidden=true;await choice.prompt();await choice.userChoice;});
const abs=p=>new URL(p,location.href).href;
async function check(){const c=await caches.open(CACHE);return (await Promise.all(files.map(p=>c.match(abs(p))))).every(Boolean);}
const mib=Math.ceil(total/1024/1024);
async function update(){if(await check()){offline.textContent='Offline verfügbar';offline.disabled=true;status.textContent='Die Bibeltexte und die Volltextsuche sind auf diesem Gerät gespeichert.';}else{offline.textContent='Offline speichern ('+mib+' MB)';offline.disabled=false;}}
if('serviceWorker' in navigator&&'caches' in window&&location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(async()=>{offline.hidden=false;await update();}).catch(error=>{status.textContent='Offline-Speicherung ist in diesem Browser nicht verfügbar.';console.warn(error);});
 offline.addEventListener('click',async()=>{if(busy)return;busy=true;offline.disabled=true;
  try{const c=await caches.open(CACHE);let done=0;for(const p of files){status.textContent='Offline-Speicherung: '+done+' von '+files.length+' Bestandteilen';const url=abs(p);if(!await c.match(url)){const r=await fetch(url);if(!r.ok)throw Error('Datei '+p+' nicht verfügbar');await c.put(url,r);}done++;}await update();}
  catch(error){status.textContent='Offline-Speicherung nicht abgeschlossen. '+error.message+' – erneut versuchen.';offline.disabled=false;console.error(error);}finally{busy=false;}
 });
}
})();