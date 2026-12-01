const fs=require('fs'), path=require('path'), {JSDOM}=require('jsdom');
const DIR=require('path').join(__dirname,'..','..','strona');
const html=fs.readFileSync(path.join(DIR,'index.html'),'utf8');
let pass=0, fail=0; const ok=(c,m)=>{ if(c){pass++; console.log('OK  ',m);} else {fail++; console.log('FAIL',m);} };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function enc(pts){ let lat=0,lng=0,s=''; const e=v=>{ v=v<0?~(v<<1):(v<<1); let o=''; while(v>=0x20){ o+=String.fromCharCode((0x20|(v&0x1f))+63); v>>=5;} return o+String.fromCharCode(v+63); };
  pts.forEach(([a,b])=>{ const A=Math.round(a*1e5),B=Math.round(b*1e5); s+=e(A-lat)+e(B-lng); lat=A; lng=B; }); return s; }
const XING=[51.090774,16.950911], ORIGIN=[51.0850,16.9400];
function makeEnv({ls={},fbMock=null,fbConfigFile=null,trains=true}={}){
  const calls={routes:[],geo:0,transit:0};
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.netlify.app/',
    beforeParse(w){
      Object.entries(ls).forEach(([k,v])=>w.localStorage.setItem(k,v));
      w.navigator.geolocation={getCurrentPosition:(ok)=>ok({coords:{latitude:ORIGIN[0],longitude:ORIGIN[1]}})};
      w.matchMedia=()=>({matches:false,addListener(){},removeListener(){}});
      w.HTMLElement.prototype.scrollIntoView=function(){};
      w.fetch=async(u)=>{ u=String(u);
        if(u.includes('transitous')){ calls.transit++; const now=Date.now();
          const seg={mode:'REGIONAL_RAIL',polyline:enc([[51.0880,16.9480],[51.0935,16.9540]]),departure:new Date(now-60000).toISOString(),arrival:new Date(now+5*60000).toISOString(),
            scheduledDeparture:new Date(now-60000).toISOString(),scheduledArrival:new Date(now+5*60000).toISOString(),realTime:true,trips:[{tripId:'t1',routeShortName:'D6 123',headsign:'Legnica'}],from:{name:'A'},to:{name:'B'}};
          return {ok:true,status:200,text:async()=>JSON.stringify(trains?[seg]:[]),json:async()=>(trains?[seg]:[])}; }
        const f=u.split('?')[0].split('/').pop();
        if(f==='firebase-config.json'){ if(!fbConfigFile) return {ok:false,status:404,text:async()=>'',json:async()=>null}; return {ok:true,status:200,text:async()=>JSON.stringify(fbConfigFile)}; }
        const p=path.join(DIR,f); if(fs.existsSync(p)){ const t=fs.readFileSync(p,'utf8'); return {ok:true,status:200,text:async()=>t,json:async()=>JSON.parse(t)}; }
        return {ok:false,status:404,text:async()=>'',json:async()=>null}; };
      if(fbMock) w.__fbMock=fbMock;
      class OverlayView{ setMap(m){ this.map=m; if(m&&this.onAdd){ this.onAdd(); this.draw&&this.draw(); } if(!m&&this.onRemove) this.onRemove(); } getPanes(){ const d=w.document.createElement('div'); if(this.constructor.name==='RailSigns') w.__railBox=d; if(this.constructor.name==='RouteX') w.__rxBox=d; return {overlayLayer:d,overlayMouseTarget:d,mapPane:d}; } getProjection(){ return {fromLatLngToDivPixel:()=>({x:1,y:1})}; } }
      const polylines=[]; w.__polylines=polylines;
      class Polyline{ constructor(o){ this.o=o; this.map=o.map; polylines.push(this);} setMap(m){ this.map=m; } addListener(e,f){ this.on=f; } }
      class GMap{ constructor(){ this.z=12; } addListener(){} getZoom(){ return this.z; } fitBounds(){} setOptions(){} setMapTypeId(){} }
      class LatLngBounds{ extend(){} }
      class Geocoder{ async geocode(q){ calls.geo++; if(q.address) calls.fwd=q; return {results:[{formatted_address:'Testowa 1, Wrocław, Polska',address_components:[{types:['route'],short_name:'Testowa'},{types:['locality'],short_name:'Wrocław'}],geometry:{location:{lat:()=>51.1,lng:()=>17.0}}}]}; } }
      const Route={async computeRoutes(req){ calls.routes.push(req); const o=req.origin, d=req.destination;
        const mid={lat:XING[0],lng:XING[1]};
        const pts=[o,{lat:(o.lat+mid.lat)/2,lng:(o.lng+mid.lng)/2},mid,{lat:(mid.lat+d.lat)/2,lng:(mid.lng+d.lng)/2},d];
        const r={durationMillis:900000,staticDurationMillis:700000,distanceMeters:6000,path:pts};
        if(req.extraComputations&&req.extraComputations.includes('TRAFFIC_ON_POLYLINE')) r.speedPaths=[{speed:'NORMAL',path:pts.slice(0,2)},{speed:'TRAFFIC_JAM',path:pts.slice(1,3)},{speed:'SLOW',path:pts.slice(2,4)},{speed:'NORMAL',path:pts.slice(3)}];
        return {routes:[r]}; }};
      w.google={maps:{OverlayView,Polyline,LatLng:function(a,b){this.a=a;this.b=b;},Map:GMap,
        importLibrary:async n=>({routes:{Route},geocoding:{Geocoder},core:{LatLngBounds},maps:{Map:GMap,TrafficLayer:class{setMap(){}},BicyclingLayer:class{setMap(){}}}})[n]}};
      const origAppend=w.Node.prototype.appendChild;
      w.Node.prototype.appendChild=function(el){ if(el&&el.tagName==='SCRIPT'&&String(el.src).includes('maps.googleapis')){ setTimeout(()=>w.__mapsLoaded&&w.__mapsLoaded(),0); return el; } return origAppend.call(this,el); };
    }});
  return {dom,w:dom.window,d:dom.window.document,calls};
}
/* prosty Firebase w pamięci */
function makeFb(db={}){
  const st={db,user:null,cbs:[],writes:0,reads:0,users:{}};
  const mkUser=(uid,email,ver=true)=>({uid,email,emailVerified:ver,providerData:[{providerId:'password'}]});
  const fire=()=>st.cbs.forEach(f=>f(st.user));
  const pathOf=r=>r.path;
  const P={initializeApp:c=>{ st.cfg=c; return {c}; }};
  const A={getAuth:()=>({}),onAuthStateChanged:(a,f)=>{ st.cbs.push(f); setTimeout(()=>f(st.user),0); },getRedirectResult:async()=>null,
    GoogleAuthProvider:class{setCustomParameters(){}},signInWithPopup:async()=>{ st.user=mkUser('g1','gosia@example.com'); fire(); },signInWithRedirect:async()=>{},
    signInWithEmailAndPassword:async(a,e,p)=>{ const u=st.users[e]; if(!u||u.p!==p){ const er=new Error('x'); er.code='auth/invalid-credential'; throw er; } st.user=mkUser(u.uid,e); fire(); },
    createUserWithEmailAndPassword:async(a,e,p)=>{ if(st.users[e]){ const er=new Error('x'); er.code='auth/email-already-in-use'; throw er; } st.users[e]={uid:'u'+Object.keys(st.users).length,p}; st.user=mkUser(st.users[e].uid,e,false); fire(); return {user:st.user}; },
    sendEmailVerification:async()=>{}, sendPasswordResetEmail:async()=>{}, signOut:async()=>{ st.user=null; fire(); }};
  const F={getFirestore:()=>({}),serverTimestamp:()=>'TS',
    doc:(db,...p)=>({path:p.join('/')}),collection:(db,...p)=>({path:p.join('/'),coll:true}),collectionGroup:(db,name)=>({group:name}),
    getDoc:async r=>{ st.reads++; const v=st.db[pathOf(r)]; return {exists:()=>!!v,data:()=>v&&JSON.parse(JSON.stringify(v))}; },
    setDoc:async(r,v)=>{ st.writes++; st.db[pathOf(r)]=JSON.parse(JSON.stringify(v)); },
    updateDoc:async(r,v)=>{ st.writes++; if(!st.db[pathOf(r)]) throw Object.assign(new Error('nf'),{code:'not-found'}); Object.assign(st.db[pathOf(r)],JSON.parse(JSON.stringify(v))); },
    getDocs:async q=>{ const out=[]; Object.keys(st.db).forEach(k=>{ const parts=k.split('/');
        if(q.group){ if(parts.length>=2&&parts[parts.length-2]===q.group) out.push({id:parts[parts.length-1],data:()=>st.db[k],ref:{parent:{parent:{id:parts[parts.length-3]}}}}); }
        else if(k.startsWith(q.path+'/')&&parts.length===q.path.split('/').length+1) out.push({id:parts[parts.length-1],data:()=>st.db[k],ref:{parent:{parent:{id:parts[1]}}}}); });
      return {forEach:f=>out.forEach(f),size:out.length}; }};
  return {mock:{P,A,F},st};
}
function extFb(FB){
  const F=FB.mock.F, st=FB.st; let seq=0;
  const baseDoc=F.doc;
  F.doc=(a,...p)=>{ if(a&&a.coll&&!p.length){ const id='auto'+(++seq); return {path:a.path+'/'+id,id}; } const r=baseDoc(a,...p); r.id=p[p.length-1]; return r; };
  F.query=(c,...conds)=>({...c,conds}); F.where=(f,op,v)=>({f,op,v});
  F.deleteDoc=async r=>{ st.dels=(st.dels||0)+1; delete st.db[r.path]; };
  const baseList=F.getDocs;
  F.getDocs=async q=>{ const res=await baseList(q); const keep=[]; res.forEach(d=>{ const v=d.data(); if((q.conds||[]).every(c=>c.op==='>'?v[c.f]>c.v:c.op==='<'?v[c.f]<c.v:true)) keep.push(d); }); return {forEach:f=>keep.forEach(f),size:keep.length}; };
  return FB;
}
const CFG={apiKey:'AIzaFB',projectId:'roza-konta',appId:'1:2:web:3'};
async function login(E,email,pw){ E.d.getElementById('acctBtn').click(); await sleep(20); E.d.getElementById('acEmail').value=email; E.d.getElementById('acPass').value=pw; E.d.getElementById('acIn').click(); await sleep(600); E.d.getElementById('acctClose').click(); }
(async()=>{
  const FB=extFb(makeFb());
  FB.st.users['ola@example.com']={uid:'o1',p:'haslo123'}; FB.st.users['szef@example.com']={uid:'a1',p:'admin123'};
  FB.st.db['users/a1']={email:'szef@example.com',role:'admin'};
  // 1. niezalogowany: aplikacja nie działa
  let E=makeEnv({ls:{key:'AIzaOWN1',keyFrom:'own'},fbMock:FB.mock,fbConfigFile:CFG}); await sleep(500);
  const gate=E.d.getElementById('gate');
  ok(!gate.hidden&&/Zaloguj się/.test(gate.textContent)&&/bez czekania na zatwierdzenie/.test(gate.textContent),'niezalogowany: komunikat o logowaniu');
  ok(E.d.getElementById('go').disabled&&/Zaloguj/.test(E.d.getElementById('go').textContent),'niezalogowany: przycisk „Sprawdź” wyłączony');
  await E.w.eval('check("test")'); await sleep(100);
  ok(E.calls.routes.length===0,'niezalogowany: zero zapytań o trasy (także auto)');
  ok(E.d.getElementById('ver').textContent==='Taxi Radar · wersja 1.13.5','stopka: Taxi Radar · wersja 1.12.0');
  gate.querySelector('#gateLogin').click(); await sleep(20);
  ok(!E.d.getElementById('acctSheet').hidden,'przycisk w komunikacie otwiera logowanie');
  // nowe konto bez zatwierdzania
  E.d.getElementById('acEmail').value='nowy@example.com'; E.d.getElementById('acPass').value='haslo123'; E.d.getElementById('acNew').click(); await sleep(700);
  ok(gate.hidden&&!E.d.getElementById('go').disabled,'nowe konto działa od razu, bez zatwierdzania');
  ok(FB.st.db['users/u2']&&!('status' in FB.st.db['users/u2']),'nowe konto bez pola stanu (aktywne)');
  E.dom.window.close();

  // 2. zalogowany: pomiar, Ostatnie trasy, porównanie
  FB.st.user=null; FB.st.cbs=[];
  E=makeEnv({ls:{key:'AIzaOWN1',keyFrom:'own'},fbMock:FB.mock,fbConfigFile:CFG}); await sleep(400);
  await login(E,'ola@example.com','haslo123');
  ok(E.d.getElementById('gate').hidden,'zalogowany: bez blokady');
  E.d.getElementById('go').click(); await sleep(3500);
  ok(E.calls.routes.length===8,'pomiar: 8 tras');
  ok(!JSON.parse(E.w.localStorage.getItem('routeHist')||'[]').length&&!E.d.getElementById('saveMeas').disabled,'pomiar nie zapisuje się sam; przycisk „Zapisz pomiar” aktywny');
  E.d.getElementById('saveMeas').click(); await sleep(50);
  ok(E.d.getElementById('saveMeas').disabled&&/zapisany/.test(E.d.getElementById('saveMeas').textContent),'po zapisie: „✓ Pomiar zapisany”');
  const hl=JSON.parse(E.w.localStorage.getItem('routeHist')||'[]');
  ok(hl.length===1&&hl[0].tiles.length===8&&hl[0].tiles[0].to,'Ostatnie trasy: pomiar zapisany (8 kafelków z punktami)');
  await sleep(1800);
  ok(FB.st.db['users/o1/data/history']&&FB.st.db['users/o1/data/history'].items.length===1,'Ostatnie trasy: zapis w koncie');
  E.d.getElementById('histPane').open=true; await sleep(30);
  const hr=E.d.querySelector('#histBox .hrow'); ok(hr&&/8 tras/.test(hr.textContent),'panel Ostatnie trasy: lista pomiarów');
  hr.click(); await sleep(20);
  ok(E.d.getElementById('hCmp')&&/^▶ Odtwórz/.test(E.d.getElementById('hCmp').textContent)&&E.d.getElementById('hCmp').classList.contains('sbtn')&&/zużyje 8 tras · zostało \d+ z 2000/.test(E.d.querySelector('#hCmp small').textContent),'wybór pomiaru: mały „▶ Odtwórz”, małym tekstem zużycie i ile zostało: '+E.d.getElementById('hCmp').textContent);
  E.d.getElementById('hName').value='Dom rano'; E.d.getElementById('hRen').click(); await sleep(30);
  ok(JSON.parse(E.w.localStorage.getItem('routeHist'))[0].name==='Dom rano'&&/Dom rano/.test(E.d.querySelector('#histBox .hrow').textContent),'nazwa pomiaru');
  E.d.querySelector('#histBox .hrow').click(); await sleep(10); if(!E.d.getElementById('hCmp')) { E.d.querySelector('#histBox .hrow').click(); await sleep(10); }
  const n0=E.calls.routes.length; E.d.getElementById('hCmp').click(); await sleep(3000);
  const card=E.d.querySelector('#histBox .hcard');
  ok(E.calls.routes.length===n0+8&&card&&/Średnio/.test(card.textContent)&&card.querySelectorAll('.hc .b1').length===8,'porównanie: 8 tras do tych samych punktów, karta z wynikiem');
  const rq=E.calls.routes.slice(n0); ok(rq.every((r,k)=>Math.abs(r.destination.lat-hl[0].tiles[k].to[0])<1e-6),'porównanie: te same punkty końcowe');
  const by=JSON.parse(E.w.localStorage.getItem('usageMonth')).by;
  ok(by.r['porównanie z ostatnią trasą']===8,'koszty: porównanie liczone osobno ('+JSON.stringify(by.r)+')');
  ok(by.fbW&&by.fbW['ostatnie trasy']>=1&&by.fbR['logowanie: profil']>=1,'koszty: zapisy i odczyty bazy z przyczyną');
  // wygląd i tryby
  ok(E.d.getElementById('go').textContent.startsWith('Sprawdź najszybszą trasę')&&/8 tras · 0 zł · zostało \d+ z 2000 tras Twojego limitu/.test(E.d.getElementById('go').textContent),'przycisk: „Sprawdź najszybszą trasę” z kosztem: '+E.d.getElementById('go').textContent);
  ok(E.d.getElementById('modeBox')&&/różne kierunki · 5 km/.test(E.d.getElementById('modeSum').textContent),'lista trybów pod przyciskiem: domyślnie różne kierunki z dystansem');
  ok(!/Powered by Google/.test(E.d.body.textContent)&&!/pasek po prawej/.test(E.d.querySelector('.legend').textContent.replace(/display:none/,'')) ,'bez napisów „Powered by Google” i „pasek po prawej”');
  ok(/Wpisz punkt docelowy/.test(E.d.getElementById('destBox').textContent)&&!/Do 15 adresów/.test(E.d.getElementById('destBox').textContent),'„Wpisz punkt docelowy”, bez opisu limitu');
  // oko na kafelku
  const eye=E.d.querySelector('#t1 .eye'); ok(eye,'oko na kafelku');
  const pl0=E.w.__polylines.filter(l=>l.map).length; eye.click(); await sleep(200);
  ok(E.d.getElementById('t1').classList.contains('mapoff')&&JSON.parse(E.w.localStorage.getItem('routesOff')).includes('d1'),'oko ukrywa trasę 1');
  eye.click(); await sleep(100); ok(!E.d.getElementById('t1').classList.contains('mapoff'),'drugie stuknięcie pokazuje trasę');
  E.d.getElementById('lyrRoutes').checked=false; E.d.getElementById('lyrRoutes').dispatchEvent(new E.w.Event('change')); await sleep(100);
  ok([...E.d.querySelectorAll('#grid .tile.mapoff')].length===8,'przełącznik „Trasy na mapie” ukrywa wszystkie');
  E.d.getElementById('lyrRoutes').checked=true; E.d.getElementById('lyrRoutes').dispatchEvent(new E.w.Event('change')); await sleep(100);
  // własny adres: kafelek otwarty i kółko z minutami na orbicie
  Object.defineProperty(E.d.getElementById('rose'),'clientWidth',{value:360,configurable:true}); Object.defineProperty(E.d.getElementById('rose'),'clientHeight',{value:380,configurable:true});
  E.d.getElementById('destInput').value='Dworzec Główny'; E.d.getElementById('destAdd').click(); await sleep(1200);
  ok(!E.d.getElementById('detail').hidden&&E.w.eval('openTile')===9,'po dodaniu adresu jego kafelek otwiera się sam');
  const od=E.d.querySelector('#orbit .orb-d[data-i="9"]');
  ok(od&&/^\d+$/.test(od.textContent)&&od.style.background,'kółko z minutami w kolorze kafelka na orbicie: '+(od&&od.textContent));
  // tryb miejsc z Google
  E.w.google.maps.importLibrary=(orig=>async n=>n==='places'?{Place:{searchByText:async req=>{ E.calls.places=req; return {places:[{displayName:'Auto-Serwis A',formattedAddress:'Mechaniczna 1, Wrocław, Polska',location:{lat:()=>51.09,lng:()=>16.95}},{displayName:'Mechanik B',formattedAddress:'B 2',location:{lat:()=>51.08,lng:()=>16.93}}]}; }}}:orig(n))(E.w.google.maps.importLibrary);
  E.d.getElementById('modeBox').open=true; E.d.getElementById('mode').value='places'; E.d.getElementById('mode').dispatchEvent(new E.w.Event('change'));
  E.d.getElementById('plKw').value='mechanik'; E.d.getElementById('plKw').dispatchEvent(new E.w.Event('input'));
  E.d.getElementById('plRating').value='4'; E.d.getElementById('plRating').dispatchEvent(new E.w.Event('change'));
  E.d.getElementById('plOpen').checked=true; E.d.getElementById('plOpen').dispatchEvent(new E.w.Event('change'));
  ok(/^Szukaj: mechanik/.test(E.d.getElementById('go').textContent)&&/1 wyszukanie miejsc \+ 9 tras · 0 zł/.test(E.d.getElementById('go').textContent),'tryb miejsc: koszt na przycisku przed kliknięciem: '+E.d.getElementById('go').textContent);
  E.w.eval('(()=>{ const m=JSON.parse(localStorage.getItem("usageMonth")); m.pl=5000; localStorage.setItem("usageMonth",JSON.stringify(m)); renderUsage(); })()');
  ok(/koszt ok\. 0,12 zł \(0,032 USD\)/.test(E.d.getElementById('go').textContent)&&E.d.querySelector('#go .gocost.paid'),'po wyczerpaniu puli: cena na przycisku: '+E.d.getElementById('go').textContent);
  E.w.eval('(()=>{ const m=JSON.parse(localStorage.getItem("usageMonth")); m.pl=0; localStorage.setItem("usageMonth",JSON.stringify(m)); renderUsage(); })()');
  const nR=E.calls.routes.length; E.d.getElementById('go').click(); await sleep(2500);
  ok(E.calls.places&&E.calls.places.textQuery==='mechanik'&&E.calls.places.minRating===4&&E.calls.places.isOpenNow===true&&!E.calls.places.fields.includes('rating'),'wyszukanie miejsc: filtry ocena i otwarte, bez pola oceny (taryfa Pro)');
  ok(E.calls.routes.length-nR===3,'trasy tylko do 2 miejsc i 1 adresu (kierunki z poprzedniego pomiaru): '+(E.calls.routes.length-nR));
  ok(/Auto-Serwis/.test(E.d.getElementById('t2').textContent)&&/Mechanik B/.test(E.d.getElementById('t6').textContent),'znalezione miejsca na kafelkach kierunków (Pn-Wsch, Pd-Zach)');
  ok(/brak w tym kierunku/.test(E.d.getElementById('t1').textContent)&&E.d.querySelectorAll('#grid2 .tile').length===1,'puste kierunki: „brak w tym kierunku”, bez kafelków 10, 11');
  ok(JSON.parse(E.w.localStorage.getItem('usageMonth')).pl===1,'koszty: 1 wyszukanie miejsc');
  const hp=JSON.parse(E.w.localStorage.getItem('routeHist'));
  ok(hp.length>=1&&hp.some(h=>h.mode!=='places'),'poprzedni pomiar jest w Ostatnich trasach (zapisany wcześniej, bez duplikatu)');
  ok(JSON.parse(E.w.localStorage.getItem('customDest')).length===1,'znalezione miejsca nie trafiają do stałych adresów');
  E.d.getElementById('mode').value='dirs'; E.d.getElementById('mode').dispatchEvent(new E.w.Event('change'));
  // Moje miejsca
  E.d.getElementById('placesPane').open=true; await sleep(20);
  E.d.getElementById('plNew').click(); await sleep(20);
  E.d.getElementById('plName').value='Dom'; E.d.getElementById('plAddr').value='Legnicka 50'; E.d.getElementById('plDesc').value='brama od podwórka';
  E.d.getElementById('plSave').click(); await sleep(400);
  const pk=Object.keys(FB.st.db).find(k=>k.startsWith('users/o1/places/'));
  ok(pk&&FB.st.db[pk].name==='Dom'&&FB.st.db[pk].desc==='brama od podwórka'&&FB.st.db[pk].pos.length===2,'Moje miejsca: zapis w koncie (nazwa, opis, punkt)');
  ok(by&&JSON.parse(E.w.localStorage.getItem('usageMonth')).by.g['Moje miejsca: adres']===1,'Moje miejsca: wyszukanie adresu w kosztach');
  Object.defineProperty(E.d.getElementById('rose'),'clientWidth',{value:360}); Object.defineProperty(E.d.getElementById('rose'),'clientHeight',{value:380});
  E.w.eval('renderOrbit()');
  const oi=E.d.querySelector('#orbit .orb-i');
  ok(oi&&E.d.getElementById('rose').classList.contains('orb')&&/km/.test(oi.getAttribute('aria-label')),'orbita: kółko miejsca wokół kafelków: '+(oi&&oi.getAttribute('aria-label')));
  const lx=parseFloat(oi.style.left), ty=parseFloat(oi.style.top);
  ok((lx<10||lx>350||ty<10||ty>370),'orbita: kółko na obrzeżu siatki ('+lx+','+ty+')');
  { const n0=E.calls.routes.length; E.d.getElementById('go').click(); await sleep(4000);
    ok(E.calls.routes.length-n0===8+1+1&&E.w.eval('last.placeT')&&Object.keys(E.w.eval('last.placeT')).length===1,'pomiar liczy też trasę do Mojego miejsca (warstwa włączona)');
    const om=E.d.querySelector('#orbit .orb-i .opm'); ok(om&&/\d+′/.test(om.textContent)&&/good|mid|bad|orange/.test(om.className),'minuty pod ikoną Mojego miejsca w kolorze filtra: '+(om&&om.className));
    ok(/1 dodatkowe zapytanie/.test(E.d.getElementById('placesBox').textContent)&&/\+1 trasa na pomiar/.test(E.d.getElementById('placesBox').textContent),'Moje miejsca: informacja o dodatkowych zapytaniach');
    const pc=E.d.querySelector('#placesBox [data-pon]'); pc.checked=false; pc.dispatchEvent(new E.w.Event('change')); await sleep(200);
    const pk2=Object.keys(FB.st.db).find(k=>k.startsWith('users/o1/places/'));
    ok(/9 tras/.test(E.d.getElementById('go').textContent)&&FB.st.db[pk2].on===false,'odznaczone miejsce: bez trasy (koszt na przycisku) i zapamiętane w koncie');
    const cc=E.d.querySelector('#placesBox [data-pcat]'); ok(cc&&/Bez kategorii/.test(cc.parentElement.textContent),'grupa kategorii z zaznaczeniem zbiorczym');
    cc.checked=true; cc.dispatchEvent(new E.w.Event('change')); await sleep(200);
    ok(FB.st.db[pk2].on===true&&/10 tras/.test(E.d.getElementById('go').textContent),'zaznaczenie kategorii włącza minuty dla jej miejsc'); }
  E.d.getElementById('tc').click(); await sleep(20);
  const os=E.d.getElementById('originSheet');
  ok(!os.hidden&&os.closest('#rose')&&os.querySelector('#useGps')&&os.querySelector('#addrInput')&&os.querySelector('#pickOnMap'),'środkowy kafelek: okienko z 3 opcjami na siatce');
  E.d.getElementById('originClose').click(); ok(os.hidden,'✕ zamyka okienko');
  oi.click(); await sleep(20);
  ok(!E.d.getElementById('placeCard').hidden&&/Dom/.test(E.d.getElementById('placeCard').textContent)&&/brama od podwórka/.test(E.d.getElementById('placeCard').textContent),'stuknięcie kółka: karta z opisem');
  // zgłoszenia z drogi
  E.d.getElementById('repPane').open=true; await sleep(100);
  E.d.querySelector('[data-rep="block"]').click(); await sleep(300);
  const rk=Object.keys(FB.st.db).find(k=>k.startsWith('reports/'));
  ok(rk&&FB.st.db[rk].type==='block'&&FB.st.db[rk].exp>Date.now()&&FB.st.db[rk].uid==='o1','zgłoszenie zapisane z czasem wygaśnięcia');
  ok(/Blokada albo roboty/.test(E.d.getElementById('repBox').querySelector('.rlist').textContent),'zgłoszenie na liście');
  E.d.querySelector('[data-rep="jam"]').click(); await sleep(200);
  ok(/Odczekaj/.test(E.d.getElementById('repNote').textContent),'kolejne zgłoszenie najwcześniej po minucie');
  FB.st.db['reports/old']={type:'jam',pos:[51.1,17],uid:'x',at:Date.now()-3600000,exp:Date.now()-1000};
  await E.w.eval('loadReports(true)'); await sleep(50);
  ok(E.w.eval('reports.list.length')===1,'wygasłe zgłoszenia nie są pobierane');
  // dymek przejazdu: zgłoszenie zamknięcia
  E.w.eval('rail.sel="awicenny"; rail.signs&&rail.signs.draw()'); await sleep(20);
  const xb=E.w.__railBox&&E.w.__railBox.querySelector('.xbub [data-xr="rail"]');
  ok(xb,'dymek przejazdu: przyciski „Zamknięty teraz / Otwarty teraz”');
  E.w.localStorage.setItem('repAt','0'); xb.click(); await sleep(300);
  const rr=Object.values(FB.st.db).find(v=>v.type==='rail');
  ok(rr&&rr.xid==='awicenny','zgłoszenie z dymka przypisane do przejazdu');
  const fbk=Object.keys(FB.st.db).find(k=>k.startsWith('xfeedback/'));
  ok(fbk&&typeof FB.st.db[fbk].ok==='boolean'&&FB.st.db[fbk].pred,'potwierdzenie prognozy zapisane (zgodna: '+(fbk&&FB.st.db[fbk].ok)+')');
  // popyt od kierowców: tylko dane administratora
  E.d.getElementById('livePane').open=true; await sleep(100);
  ok(!E.d.querySelector('[data-lv]')&&!E.d.getElementById('livePub'),'popyt od kierowców: użytkownik nie ocenia, nie widzi formularza');
  FB.st.db['live/demand']={levels:{'Oporów':3,'Stare Miasto':4},at:Date.now()-600000,by:'a1'};
  await E.w.eval('loadLive(true)'); await sleep(50);
  const lrs=[...E.d.querySelectorAll('#liveBox .lrow')];
  ok(lrs.length===2&&/Stare Miasto/.test(lrs[0].textContent)&&/bardzo wysoki/.test(lrs[0].textContent),'lista osiedli z danych administratora: '+lrs.map(x=>x.textContent).join(' | '));
  E.d.getElementById('lyrLive').checked=true; E.d.getElementById('lyrLive').dispatchEvent(new E.w.Event('change')); await sleep(100);
  ok(E.w.localStorage.getItem('lyrLive')==='1','warstwa popytu od kierowców włączona');
  // zużycie użytkownika
  E.d.getElementById('billPane').open=true; await sleep(300);
  ok(/trasy/.test(E.d.getElementById('billBox').textContent)&&/limit 2000/.test(E.d.getElementById('billBox').textContent)&&/nie rachunek/.test(E.d.getElementById('billBox').textContent)&&/Zużycie użytkownika/.test(E.d.getElementById('billPane').textContent),'Zużycie użytkownika: zużycie, limit, bez słowa rozliczenia');
  // koszty: pozycja bazy z przyczynami
  E.d.getElementById('costs').open=true; await sleep(300);
  const ut=E.d.getElementById('usage').textContent;
  ok(/Zapisy na co:.*zgłoszenia z drogi: wysłanie/.test(ut)&&/Odczyty na co:/.test(ut)&&/usunięć/.test(ut),'koszty: baza z przyczynami odczytów i zapisów');
  E.dom.window.close();

  // 3. administrator: stan konta, limity, ogłoszenie, rozliczenia
  FB.st.user=null; FB.st.cbs=[];
  FB.st.db['users/o1'].key='AIzaPRZYDZ'; FB.st.db['users/o1'].keyLabel='k1';
  E=makeEnv({fbMock:FB.mock,fbConfigFile:CFG}); await sleep(400);
  await login(E,'szef@example.com','admin123');
  E.d.getElementById('annPane').open=true; await sleep(100);
  E.d.getElementById('anTitle').value='Sobota: most zamknięty'; E.d.getElementById('anText').value='Objazd przez Rakowiecki.'; E.d.getElementById('anPub').click(); await sleep(300);
  const ak=Object.keys(FB.st.db).find(k=>k.startsWith('announcements/'));
  ok(ak&&FB.st.db[ak].title==='Sobota: most zamknięty','administrator publikuje ogłoszenie');
  ok(E.d.querySelector('#annBox article.ann h4').textContent==='Sobota: most zamknięty','ogłoszenie jako kafelek');
  E.d.getElementById('acctBtn').click(); await sleep(50); E.d.getElementById('acUsers').click(); await sleep(300);
  E.d.querySelector('[data-ue="o1"]').click(); await sleep(50);
  let ur=E.d.querySelector('.urow[data-uid="o1"]');
  ok(ur&&ur.querySelector('.ust2')&&ur.querySelector('.lr'),'panel: stan konta i limity');
  ur.querySelector('.ust2').value='suspended'; ur.querySelector('.uw').value='test'; ur.querySelector('.lr').value='9'; ur.querySelector('.us').click(); await sleep(200);
  ok(FB.st.db['users/o1'].status==='suspended'&&FB.st.db['users/o1'].limit_r===9&&FB.st.db['users/o1'].key==='AIzaPRZYDZ','zawieszenie zostawia klucz, limit zapisany');
  E.d.querySelector('[data-ue="a1"]').click(); await sleep(50);
  ur=E.d.querySelector('.urow[data-uid="a1"]'); ur.querySelector('.ust2').value='blocked'; ur.querySelector('.us').click(); await sleep(100);
  ok(acctStatusOf(FB,'a1')==='active'&&/własnego konta/.test(E.d.getElementById('acctBox').textContent),'administrator nie zablokuje siebie');
  E.d.getElementById('livePane').open=true; await sleep(100);
  E.d.getElementById('liveText').value='Osiedle;Poziom\nKrzyki - Partynice;2\nNiema Takiego;3'; E.d.getElementById('livePub').click(); await sleep(100);
  ok(/nieznane osiedle/.test(E.d.getElementById('liveNote').textContent)&&FB.st.db['live/demand'].levels['Oporów']===3,'publikacja popytu: błędna nazwa zatrzymuje');
  E.d.getElementById('liveText').value='Osiedle;Poziom\nkrzyki - partynice;2\nOporów;4\nLeśnica;'; E.d.getElementById('livePub').click(); await sleep(200);
  ok(JSON.stringify(FB.st.db['live/demand'].levels)==='{"Krzyki - Partynice":2,"Oporów":4}','publikacja popytu: komplet danych zastępuje poprzedni');
  E.d.getElementById('acctBtn').click(); await sleep(50); E.d.getElementById('acctBtn').click(); await sleep(50); E.d.getElementById('acUsers').click(); await sleep(300);
  FB.st.db['users/x7']={email:'zly@example.com',role:'user',key:'AIzaZLY77',keyLabel:'kierowca-7'};
  E.d.getElementById('acUsers').click(); await sleep(300);
  E.d.querySelector('[data-ue="x7"]').click(); await sleep(50);
  let u7=E.d.querySelector('.urow[data-uid="x7"]'); u7.querySelector('.ust2').value='blocked'; u7.querySelector('.us').click(); await sleep(300);
  const tk=Object.keys(FB.st.db).find(k=>k.startsWith('adminTodo/'));
  ok(FB.st.db['users/x7'].key===''&&tk&&FB.st.db[tk].keyLabel==='kierowca-7'&&FB.st.db[tk].keyEnd==='LY77','blokada: klucz odebrany i powiadomienie administratora z nazwą klucza');
  const an=E.d.getElementById('adminNote');
  ok(!an.hidden&&/kierowca-7/.test(an.textContent)&&an.querySelector('a[href*="console.cloud.google.com/apis/credentials"]'),'powiadomienie u góry z linkiem do Danych logowania');
  an.querySelector('[data-todo]').click(); await sleep(200);
  ok(an.hidden&&!Object.keys(FB.st.db).some(k=>k.startsWith('adminTodo/')),'„Zrobione” usuwa powiadomienie');
  E.d.getElementById('acctBtn').click(); await sleep(50); E.d.getElementById('acUsers').click(); await sleep(300);
  E.d.getElementById('acBills').click(); await sleep(400);
  ok(FB.st.db['users/o1'].bills&&Object.values(FB.st.db['users/o1'].bills)[0].val>=0,'rozliczenia zapisane w kontach');
  E.dom.window.close();

  // 4. zawieszony użytkownik
  FB.st.user=null; FB.st.cbs=[]; FB.st.db['users/o1'].ownKey='';
  E=makeEnv({fbMock:FB.mock,fbConfigFile:CFG}); await sleep(400);
  await login(E,'ola@example.com','haslo123');
  ok(!E.d.getElementById('gate').hidden&&/zawieszone/.test(E.d.getElementById('gate').textContent)&&/test/.test(E.d.getElementById('gate').textContent),'zawieszony: komunikat z powodem');
  const n1=E.calls.routes.length; await E.w.eval('check("t")'); await sleep(100);
  ok(E.calls.routes.length===n1,'zawieszony: bez zapytań');
  E.d.getElementById('billPane').open=true; await sleep(50);
  ok(/Zestawienia miesięczne od administratora/.test(E.d.getElementById('billBox').textContent)&&E.d.querySelectorAll('#billBox .brow').length===1,'użytkownik widzi rozliczenie od administratora');
  // odwieszenie z limitem 9 tras: pomiar 8 przechodzi, następny nie
  FB.st.db['users/o1'].status='active'; await E.w.eval('acctRefreshProfile()'); await sleep(100);
  ok(E.d.getElementById('gate').hidden,'odwieszenie działa po odświeżeniu profilu');
  E.w.eval('(()=>{ const m=JSON.parse(localStorage.getItem("usageMonth")); m.r=0; localStorage.setItem("usageMonth",JSON.stringify(m)); acct.sum=null; })()');
  await E.w.eval('check("t")'); await sleep(3500); const n2=E.calls.routes.length;
  await E.w.eval('check("t")'); await sleep(200);
  ok(E.calls.routes.length===n2&&/limit tras/.test(E.d.getElementById('msg').textContent),'limit miesięczny zatrzymuje pomiar: '+E.d.getElementById('msg').textContent.slice(0,80));
  // blokada: klucz od administratora znika
  FB.st.db['users/o1'].status='blocked'; await E.w.eval('acctRefreshProfile()'); await sleep(100);
  ok(/zablokowane/.test(E.d.getElementById('gate').textContent)&&!E.w.localStorage.getItem('key'),'zablokowany: brak dostępu i klucz od administratora usunięty');
  E.dom.window.close();
  console.log(`\n${pass} OK, ${fail} błędów`);
  process.exit(fail?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
function acctStatusOf(FB,uid){ const v=FB.st.db['users/'+uid]; return v.status||'active'; }
