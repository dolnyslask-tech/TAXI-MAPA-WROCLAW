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
(async()=>{
  // 1. bez klucza: demo, wersja, konto bez konfiguracji
  let E=makeEnv(); await sleep(300);
  ok(E.d.getElementById('ver').textContent.includes('1.13.4'),'stopka: wersja 1.13.4');
  ok(E.d.querySelector('h1').textContent==='Taxi Radar'&&E.d.title==='Taxi Radar','nagłówek i tytuł: Taxi Radar');
  ok(!E.d.getElementById('destMic'),'brak przycisku mikrofonu');
  ok(E.d.getElementById('lyrStreets')&&E.d.getElementById('lyrStreets').checked,'warstwa „Nazwy ulic” domyślnie włączona');
  ok(E.w.eval('darkStyles()').some(s=>s.featureType==='road'&&s.elementType==='labels.text'&&s.stylers[0].visibility==='on'),'styl mapy: nazwy ulic widoczne');
  E.d.getElementById('lyrStreets').click(); await sleep(10);
  ok(E.w.localStorage.getItem('lyrStreets')==='0'&&!E.w.eval('darkStyles()').some(s=>s.featureType==='road'&&s.elementType==='labels.text'),'odznaczenie „Nazwy ulic” chowa nazwy');
  E.d.getElementById('lyrStreets').click();
  ok(E.w.eval('CROSSINGS').filter(x=>/^Przejazd przy ul\./.test(x.name)).length===8&&!E.w.eval('CROSSINGS').some(x=>x.name==='Przejazd kolejowy'),'8 przejazdów bez nazwy nazwanych od najbliższej ulicy');
  const costTxt=E.d.getElementById('usage')?E.d.getElementById('usage').textContent:'';
  ok(E.d.getElementById('acctBtn').textContent.includes('Zaloguj'),'przycisk konta u góry: „Zaloguj”');
  E.d.getElementById('acctBtn').click(); await sleep(20);
  ok(!E.d.getElementById('acctSheet').hidden&&E.d.getElementById('acCfg'),'bez konfiguracji: panel konta z polem konfiguracji Firebase');
  ok(!E.w.document.querySelector('script[src*="gstatic.com/firebasejs"]'),'bez konfiguracji Firebase się nie wczytuje');
  E.dom.window.close();

  // 2. z kluczem: pomiar, panel kafelka
  E=makeEnv({ls:{key:'AIzaTEST1234'}}); await sleep(300);
  E.d.getElementById('go').click(); await sleep(4000);
  ok(E.calls.routes.length===8,'Sprawdź teraz: 8 tras ('+E.calls.routes.length+')');
  ok(!E.calls.routes.some(r=>r.extraComputations),'główne trasy bez droższego ruchu na odcinkach');
  // sekcja przejazdów pod mapą i oznaczenia na trasach
  const ti=E.d.getElementById('trainInfo');
  ok(!ti.hidden&&ti.querySelector('details#xsec')&&!ti.querySelector('details#xsec').open,'sekcja „Przejazdy kolejowe” pod mapą, zwinięta');
  ok(/Przejazdy: teraz zamknięty Awicenny/.test(E.d.getElementById('xsum').textContent),'nagłówek sekcji krótko: '+E.d.getElementById('xsum').textContent);
  const xr=ti.querySelector('.xr2');
  ok(xr&&/^\d\d:\d\d–\d\d:\d\d$/.test(xr.querySelector('.xt').textContent)&&/Ibn Siny Awicenny/.test(xr.textContent)&&/KD D6/.test(xr.textContent),'wiersz: godziny rogatek, przejazd, pociąg: '+(xr&&xr.textContent));
  ok(xr.querySelector('.xon')&&/trasa \d/.test(xr.querySelector('.xon').textContent),'wiersz: oznaczenie tras przez przejazd');
  ti.querySelector('details').open=true; await sleep(5200);
  ok(ti.querySelector('details').open,'sekcja zostaje rozwinięta po odświeżeniu');
  const rx=E.w.__rxBox&&E.w.__rxBox.querySelector('.rx[data-x="awicenny"]');
  ok(rx&&rx.classList.contains('closed')&&/\d\d:\d\d–\d\d:\d\d/.test(rx.textContent),'przejazd oznaczony na trasie: czerwony znak z godzinami');
  const t2=E.d.getElementById('t2'); t2.click(); await sleep(50);
  const det=E.d.getElementById('detail');
  ok(!det.hidden,'stuknięcie kafelka 2 otwiera panel');
  ok(!det.querySelector('.nav')&&!det.textContent.includes('otwiera aplikację nawigacji'),'brak osobnego bloku „Nawiguj” i jego opisu');
  ok(!det.querySelector('#dDestInput')&&E.d.querySelectorAll('input[placeholder*="Wrocław"]').length===1,'pole własnego adresu tylko w panelu głównym (nie w szczegółach)');
  ok(!det.textContent.includes('Szczegółowe trasy sprawdzą'),'brak opisu nad przyciskiem „Szczegółowe trasy”');
  const row=det.querySelector('.var');
  ok(row&&row.querySelectorAll('.vnav a.navbtn').length===2,'przyciski Google Maps i Waze w wierszu trasy');
  ok(row.querySelector('.vnav a.nav-g').href.includes('destination='),'link Google Maps z punktem docelowym trasy');
  await sleep(600);
  ok(E.calls.routes.filter(r=>r.extraComputations).length===0,'otwarcie kafelka: bez zapytania o korki na odcinkach');
  const jb=det.querySelector('#jamBtn');
  ok(jb&&/zostało 1000 z 1000/.test(jb.textContent),'przycisk korków z pulą: '+(jb&&jb.textContent));
  ok(/ul\. Ibn Siny Awicenny/.test(det.querySelector('#obst').textContent),'przejazdy widoczne od razu, bez przycisku');
  jb.click();
  ok(/sprawdzam/.test(det.querySelector('#obst').textContent),'po naciśnięciu: „sprawdzam…”');
  await sleep(1500);
  const ob=det.querySelector('#obst');
  ok(ob&&ob.textContent.includes('Utrudnienia na trasie 2'),'katalog utrudnień w wybranej trasie');
  const jamReq=E.calls.routes.filter(r=>r.extraComputations);
  ok(jamReq.length===1&&jamReq[0].fields.includes('speedPaths'),'1 zapytanie o ruch na odcinkach (TRAFFIC_ON_POLYLINE)');
  ok(/Korek/.test(ob.textContent)&&/Wolniej/.test(ob.textContent),'katalog: korek i zwolnienie na odcinkach');
  ok(/ul\. Ibn Siny Awicenny/.test(ob.textContent),'katalog: przejazd kolejowy na trasie');
  ok(/zarejestrowanych pociągów osobowych/.test(ob.textContent),'dopisek: tylko zarejestrowane pociągi osobowe');
  const ois=[...ob.querySelectorAll('.oi')].map(e=>e.querySelector('.km').textContent);
  const kms=ois.map(s=>parseFloat(s.replace(/[^\d,]/g,'').replace(',','.')));
  ok(!det.querySelector('#jamBtn'),'po pobraniu przycisk znika');
  ok(kms.length>=3&&kms.every((v,i)=>i===0||v>=kms[i-1]),'pozycje w kolejności jazdy: '+ois.join(' | '));
  ok(/zamknięty przy dojeździe|otwarty przy dojeździe \(\d\d:\d\d\)/.test(ob.textContent),'przejazd: jasny stan przy dojeździe z godziną');
  const st=JSON.parse(E.w.localStorage.getItem('usageMonth'));
  ok(st.re===1&&st.by.re['korki na odcinkach']===1,'koszty: pozycja „korki na odcinkach” = 1');
  ok(E.w.__polylines.some(p=>p.map&&p.o.strokeColor==='#e53935'),'korek narysowany na mapie na czerwono');
  // ponowne otwarcie: bez nowego zapytania
  t2.click(); await sleep(20); t2.click(); await sleep(300);
  ok(E.calls.routes.filter(r=>r.extraComputations).length===1,'ponowne otwarcie kafelka: korki z pamięci, 0 nowych zapytań');
  // szczegółowe trasy
  const n0=E.calls.routes.length; E.d.getElementById('dFan').click(); await sleep(2500);
  const rows=[...det.querySelectorAll('.var')];
  ok(E.calls.routes.length-n0>=2&&rows.length===3,'szczegółowe trasy: 3 wiersze');
  ok(rows.every(r=>r.querySelectorAll('.vnav a').length===2),'każdy wariant ma własne przyciski nawigacji');
  ok(!det.textContent.includes('Stuknij wiersz'),'brak opisu pod wariantami');
  ok(det.querySelectorAll('#obst').length===1&&rows[0].querySelector('#obst'),'katalog przy wybranej (głównej) trasie');
  rows[1].click(); await sleep(300);
  ok(E.calls.routes.filter(r=>r.extraComputations).length===1&&/zostało 999 z 1000/.test(det.querySelector('#jamBtn').textContent),'wybór wariantu: bez zapytania, przycisk z pulą 999');
  det.querySelector('#jamBtn').click(); await sleep(1500);
  const rows2=[...det.querySelectorAll('.var')];
  ok(rows2[1].classList.contains('on')&&rows2[1].querySelector('#obst'),'wybór wariantu przenosi katalog do tego wariantu');
  ok(E.calls.routes.filter(r=>r.extraComputations).length===2,'wariant: 1 nowe zapytanie o ruch na odcinkach');
  const nav=rows2[1].querySelector('.vnav a'); const before=det.innerHTML; nav.dispatchEvent(new E.w.MouseEvent('click',{bubbles:true,cancelable:true}));
  ok(det.querySelector('.var.on')===det.querySelectorAll('.var')[1],'stuknięcie przycisku nawigacji nie zmienia wybranej trasy');
  // ✕ na kafelkach wariantów
  E.d.getElementById('dClose').click(); await sleep(20);
  const tmpTiles=[...E.d.querySelectorAll('#grid2 .tile')];
  ok(tmpTiles.length===2&&tmpTiles.every(x=>x.querySelector('.rm')),'kafelki wariantów 9 i 10 mają ✕');
  const nR=E.calls.routes.length; tmpTiles[0].querySelector('.rm').click(); await sleep(50);
  const left=[...E.d.querySelectorAll('#grid2 .tile')];
  ok(left.length===1&&/10/.test(left[0].querySelector('.nr').textContent)&&E.calls.routes.length===nR,'✕ usuwa kafelek 9, zostaje 10, bez zapytań');
  left[0].click(); await sleep(50);
  ok(!det.hidden&&det.querySelector('.var'),'pozostały wariant da się otworzyć');
  left[0].querySelector('.rm').click(); await sleep(50);
  ok(E.d.querySelectorAll('#grid2 .tile').length===0,'drugi ✕ usuwa ostatni wariant');
  // limit 15 adresów
  for(let k=0;k<4;k++){ E.d.getElementById('destInput').value='Adres '+k; E.d.getElementById('destAdd').click(); await sleep(500); }
  ok(E.calls.fwd&&E.calls.fwd.bounds&&E.calls.fwd.bounds.north>51.1&&E.calls.fwd.bounds.south<51.1&&E.calls.fwd.componentRestrictions.country==='PL','wyszukiwanie adresu: domyślnie obszar Wrocławia (podpowiedź), tylko Polska');
  ok(JSON.parse(E.w.localStorage.getItem('customDest')).length===4&&!/z 15/.test(E.d.getElementById('destBox').textContent),'można dodać ponad 3 adresy, bez licznika „z 15”');
  ok(E.d.querySelectorAll('#grid2 .tile').length===4&&E.d.getElementById('t12').querySelector('.rm'),'kafelek 12 z ✕');
  // dymek przejazdu
  const sign=E.w.__railBox&&E.w.__railBox.querySelector('.xsign[data-x="awicenny"]');
  ok(sign,'znak przejazdu na mapie');
  sign.dispatchEvent(new E.w.MouseEvent('click',{bubbles:true})); await sleep(20);
  const bub=E.w.__railBox.querySelector('.xbub');
  ok(bub&&/Awicenny/.test(bub.textContent)&&/zamknięty|Szacowane zamknięcie/.test(bub.textContent),'stuknięcie znaku: dymek z szacowanym zamknięciem: '+(bub&&bub.textContent.slice(0,120)));
  ok(/osobowych/.test(bub.textContent),'dymek: dopisek o pociągach osobowych');
  bub.querySelector('.xc').dispatchEvent(new E.w.MouseEvent('click',{bubbles:true})); await sleep(20);
  ok(!E.w.__railBox.querySelector('.xbub'),'✕ zamyka dymek');
  ok(!E.d.getElementById('jamDetail'),'brak ustawienia „korki na odcinkach” (zastąpione przyciskiem)');
  // koszty
  E.d.getElementById('costs').open=true; await sleep(20);
  const ut=E.d.getElementById('usage').textContent;
  ok(/Konta: logowanie \(Firebase Authentication\)/.test(ut)&&/Konta: zapis danych \(Firestore\)/.test(ut)&&/roza-konta/.test(ut)&&/50 000 odczytów/.test(ut),'koszty: osobne pozycje Firebase (logowanie i baza) z projektem i limitami');
  ok(/Korki na odcinkach w szczegółach kafelka/.test(E.d.getElementById('usage').textContent)&&/zużyto 2 z 1000/.test(E.d.getElementById('usage').textContent)&&/Compute Routes Enterprise/.test(E.d.getElementById('usage').textContent),'zestawienie kosztów: pozycja Enterprise');
  ok(![...E.w.document.querySelectorAll('.err')].length,'brak błędów');
  E.dom.window.close();

  // 3. Firebase: rejestracja, profil, liczniki, klucz od administratora, panel administratora
  const FB=makeFb();
  E=makeEnv({ls:{key:'AIzaOWN00001',keyFrom:'own',radius:'7'},fbMock:FB.mock,fbConfigFile:{apiKey:'AIzaFB',projectId:'roza-konta',appId:'1:2:web:3',authDomain:'roza-konta.firebaseapp.com'}});
  await sleep(400);
  E.d.getElementById('acctBtn').click(); await sleep(20);
  ok(E.d.getElementById('acG')&&E.d.getElementById('acEmail'),'konfiguracja z pliku: formularz logowania (Google i e-mail)');
  ok(FB.st.cfg&&FB.st.cfg.authDomain==='example.netlify.app','na Netlify logowanie Google przez adres aplikacji (authDomain)');
  E.d.getElementById('acEmail').value='jan@example.com'; E.d.getElementById('acPass').value='haslo123'; E.d.getElementById('acNew').click(); await sleep(400);
  const prof=FB.st.db['users/u0'];
  ok(prof&&prof.role==='user'&&prof.email==='jan@example.com','nowe konto: profil z rolą „użytkownik”');
  ok(prof.settings&&prof.settings.radius==='7','profil: ustawienia z telefonu');
  ok(!('key' in prof),'nowy użytkownik nie nadaje sobie klucza');
  await sleep(300); ok(FB.st.db['users/u0'].ownKey==='AIzaOWN00001','własny klucz z telefonu zapisany w koncie (ownKey)');
  E.d.getElementById('key').value='AIzaOWN00002'; E.d.getElementById('keySave').click(); await sleep(300);
  ok(FB.st.db['users/u0'].ownKey==='AIzaOWN00002'&&/w koncie/.test(E.d.getElementById('keyNote').textContent),'zmiana klucza w „Klucze API” aktualizuje konto');
  const devKey=Object.keys(FB.st.db).find(k=>k.startsWith('users/u0/devices/'));
  ok(devKey&&FB.st.db[devKey].mo,'liczniki urządzenia zapisane w koncie');
  const fd=JSON.parse(E.w.localStorage.getItem('fbDay')); ok(fd&&fd.r>=1&&fd.w>=2&&JSON.parse(E.w.localStorage.getItem('usageMonth')).fbL===1,'dzisiejsze liczniki Firebase i licznik logowań');
  ok(E.d.getElementById('acctBtn').textContent.includes('jan'),'przycisk konta pokazuje zalogowanego');
  ok(/niepotwierdzony/.test(E.d.getElementById('acctBox').textContent),'e-mail niepotwierdzony: przypomnienie');
  // admin nadaje klucz
  FB.st.db['users/u0'].role='admin'; FB.st.db['users/x9']={email:'kierowca@example.com',role:'user'}; FB.st.db['users/x9/devices/d1']={mo:JSON.parse(E.w.localStorage.getItem('usageMonth')).mo,r:40,re:3,g:20,map:2};
  E.d.getElementById('acOut').click(); await sleep(200);
  ok(E.w.localStorage.getItem('key')==='AIzaOWN00002','wylogowanie zostawia własny klucz');
  E.d.getElementById('acEmail').value='jan@example.com'; E.d.getElementById('acPass').value='zle'; E.d.getElementById('acIn').click(); await sleep(100);
  ok(/Zły e-mail albo hasło/.test(E.d.getElementById('acctBox').textContent),'złe hasło: komunikat po polsku');
  E.d.getElementById('acPass').value='haslo123'; E.d.getElementById('acIn').click(); await sleep(400);
  ok(/Użytkownicy/.test(E.d.getElementById('acctBox').textContent),'administrator widzi panel użytkowników');
  E.d.getElementById('acUsers').click(); await sleep(300);
  const tr=[...E.d.querySelectorAll('.utab tbody tr')].find(t=>/kierowca@example.com/.test(t.textContent));
  ok(tr&&/40/.test(tr.querySelector('.num').textContent),'tabela użytkowników ze zużyciem w miesiącu');
  E.d.querySelector('[data-ue="x9"]').click(); await sleep(50);
  const ur=E.d.querySelector('.urow[data-uid="x9"]');
  ur.querySelector('.uk').value='AIzaKIEROWCA9'; ur.querySelector('.ul').value='kierowca-1'; ur.querySelector('.us').click(); await sleep(200);
  ok(FB.st.db['users/x9'].key==='AIzaKIEROWCA9'&&FB.st.db['users/x9'].keyLabel==='kierowca-1','administrator przydziela klucz');
  E.dom.window.close();

  // 4. kierowca loguje się na nowym telefonie: klucz z konta i ustawienia z chmury
  FB.st.user=null; FB.st.cbs=[];
  FB.st.users['kierowca@example.com']={uid:'x9',p:'tajne99'}; FB.st.db['users/x9'].settings={radius:'12',colormode:'speed'}; FB.st.db['users/x9'].settingsAt=Date.now();
  E=makeEnv({fbMock:FB.mock,fbConfigFile:{apiKey:'AIzaFB',projectId:'roza-konta',appId:'1:2:web:3'}}); await sleep(400);
  E.d.getElementById('acctBtn').click(); await sleep(20);
  E.d.getElementById('acEmail').value='kierowca@example.com'; E.d.getElementById('acPass').value='tajne99'; E.d.getElementById('acIn').click(); await sleep(500);
  ok(E.w.localStorage.getItem('key')==='AIzaKIEROWCA9'&&E.w.localStorage.getItem('keyFrom')==='acct','nowy telefon: klucz od administratora po zalogowaniu');
  ok(E.d.getElementById('radius').value==='12'&&E.w.localStorage.getItem('colormode')==='speed','nowy telefon: ustawienia z konta');
  ok(/kierowca-1/.test(E.d.getElementById('acctBox').textContent),'profil pokazuje nazwę klucza');
  E.d.getElementById('costs').open=true; await sleep(300);
  ok(/wszystkie urządzenia/.test(E.d.getElementById('usage').textContent),'koszty: suma wszystkich urządzeń konta');
  E.d.getElementById('acOut').click(); await sleep(200);
  ok(!E.w.localStorage.getItem('key'),'wylogowanie usuwa klucz z konta z telefonu');
  E.dom.window.close();

  // 4b. drugi telefon właściciela: własny klucz z konta
  FB.st.user=null; FB.st.cbs=[];
  E=makeEnv({fbMock:FB.mock,fbConfigFile:{apiKey:'AIzaFB',projectId:'roza-konta',appId:'1:2:web:3'}}); await sleep(400);
  E.d.getElementById('acctBtn').click(); await sleep(20);
  E.d.getElementById('acEmail').value='jan@example.com'; E.d.getElementById('acPass').value='haslo123'; E.d.getElementById('acIn').click(); await sleep(500);
  ok(E.w.localStorage.getItem('key')==='AIzaOWN00002'&&E.w.localStorage.getItem('keyFrom')==='own'&&/w koncie/.test(E.d.getElementById('keySum').textContent),'drugi telefon: własny klucz z konta, „w koncie” w panelu Klucze API');
  E.dom.window.close();
  // 5. konfiguracja wklejona jako fragment z konsoli
  E=makeEnv({fbMock:FB.mock}); await sleep(300);
  const c=E.w.parseFbConfig('const firebaseConfig = {\n apiKey: "AIzaX",\n authDomain: "p.firebaseapp.com",\n projectId: "p",\n appId: "1:2:web:9"\n};');
  ok(c&&c.projectId==='p'&&c.appId==='1:2:web:9','konfiguracja z fragmentu konsoli Firebase rozpoznana');
  E.dom.window.close();
  console.log(`\n${pass} OK, ${fail} błędów`);
  process.exit(fail?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
