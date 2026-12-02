/* Taxi Radar na Cloudflare Pages (od 1.14.1): logowanie Google przez adres aplikacji.
   Przeglądarki (zwłaszcza iPhone) blokują dane logowania z innej domeny, dlatego /__/auth/* i /__/firebase/*
   przekazujemy do roza-konta.firebaseapp.com (na Netlify robi to plik _redirects). Pozostałe adresy: zwykłe pliki aplikacji.
   0 zł: plan darmowy Cloudflare (100 000 wywołań dziennie). */
const FIREBASE = "https://roza-konta.firebaseapp.com";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/__/auth/") || url.pathname.startsWith("/__/firebase/")) {
      const target = FIREBASE + url.pathname + url.search;
      const init = { method: request.method, headers: new Headers(request.headers), redirect: "manual" };
      init.headers.delete("host");
      if (!["GET", "HEAD"].includes(request.method)) init.body = await request.arrayBuffer();
      const res = await fetch(target, init);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
    }
    return env.ASSETS.fetch(request);
  }
};
