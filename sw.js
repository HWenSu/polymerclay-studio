const CACHE = 'clay-studio-ae93e2175328';
const FILES = ["./","assets/App-DwklD5E_.js","assets/BeadsPage-dQMmyEh1.js","assets/CanePage-_Roid293.js","assets/CardPage-BwT2KQja.js","assets/CarePage-WNPs7XX5.js","assets/CatalogPage-BLUFHVO5.js","assets/ClipPage-B_CNWyGM.js","assets/FamilyPage-_el2OLo6.js","assets/FinderDialog-DGk39A7g.js","assets/FitPage-wSWQfydU.js","assets/FollowPage-BG0KBGlR.js","assets/GuidePage-gXuc6v4q.js","assets/HomeDialog-e2cCiHOO.js","assets/HowToDialog-CC2aMahY.js","assets/IncomePage-8tEma_gu.js","assets/LessonPage-Pj4AXycA.js","assets/LibraryDialog-B4AOSmm8.js","assets/ListingPage-CKofyOSN.js","assets/LogPage-UYH3UILa.js","assets/LookPage-EE5DkNOO.js","assets/MarketPage-C32iNuwj.js","assets/MixPage-DlYiNxxv.js","assets/NestPage-Bpv4lNj0.js","assets/OrderForm-Bs-ODFIt.js","assets/OrderPage-DReb1OZ9.js","assets/OrderSetupPage-BCM9W2D9.js","assets/OrdersPage-D0pk6MFw.js","assets/PackagePage-BvRxcnz1.js","assets/PaintPage-BDp2zehy.js","assets/PalettePage-k1fDwrgi.js","assets/PassportPage-BZAaEq3m.js","assets/PatternPage-BrYXQaP3.js","assets/PlanPage-Bu3OUCxq.js","assets/PlatePage-BfYxJUCI.js","assets/PricePage-Df1qFpDw.js","assets/PrintPage-BmY0VzdL.js","assets/ProductPage-bBu1vUNt.js","assets/ProjectPage-BXfKwh_p.js","assets/ReportPage-DLWQXCKo.js","assets/ResinPage-Di1PHPTT.js","assets/SeamlessPage-CbYv5etg.js","assets/SeriesPage-Bnj_lw3A.js","assets/SettingsDialog-DWaam3rA.js","assets/ShrinkPage-Ce1Bg4Ae.js","assets/SilhouettePage-bGJC6K-E.js","assets/SketchPad-CnroR9WB.js","assets/StockPage-VfpePhJA.js","assets/SwatchPage-Ye4NDvhI.js","assets/TilePage-C7rqOJ8l.js","assets/TodayPage-CoDtoONm.js","assets/TroublePage-DuY9aUrF.js","assets/VariantsPage-rfD0lmvZ.js","assets/Viewport-DAyKUcSC.js","assets/WearPage-Cg_ZK9_s.js","assets/WelcomeDialog-8FTkqePS.js","assets/WorksheetDialog-BbOxLDgw.js","assets/WorkshopDialog-BtK1D5ib.js","assets/__vite-browser-external-BY0eM3c6.js","assets/build-B1meIx2b.js","assets/cane-BS8gRW5f.js","assets/care-BUqIzhdF.js","assets/color-6aUxkCks.js","assets/designInfo-ClBKBD6E.js","assets/facts-CkIWyoLo.js","assets/gaps.worker-Bnz65_-f.js","assets/geometry.worker-BIRt7rza.js","assets/guide-BJokkAcN.js","assets/howto-E1Zx9OZ8.js","assets/id-DNNI0D1T.js","assets/index-BylrHuAI.js","assets/index-DNyBNlQm.css","assets/library-CRk8iGs8.js","assets/listing-D_T0auzY.js","assets/logs-CWPVo_Ng.js","assets/manifold-BjgfFrW-.wasm","assets/market-CaLK7-G2.js","assets/orders-DuUM9Si8.js","assets/pattern-BrHImguJ.js","assets/pictures-CKc88kWZ.js","assets/price-DIASdPUu.js","assets/printing-BNKSFZQW.js","assets/projects-D5Nxp2IE.js","assets/recipes-DuLPTS4T.js","assets/recorder-BxRKs1Up.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/scene-D_6Jzg9c.js","assets/stock-C9FIipST.js","assets/swatches-N7uUaP5T.js","assets/sync-Bv9foZxn.js","assets/thin.worker-C-gDHLmb.js","assets/thumbnail-DGzNRF6u.js","assets/todayState-BDmjF8mP.js","assets/ui-NUpRcIsA.js","assets/undo-C7GZ2YRC.js","assets/useMold-DzWIKuVE.js","clay-test-pack.zip","icon-192.png","icon-512.png","manifest.webmanifest"];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('clay-studio-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./', { cacheName: CACHE }).then((hit) => hit || Response.error())));
    return;
  }
  event.respondWith(caches.match(request, { cacheName: CACHE, ignoreSearch: true }).then((hit) => hit || fetch(request)));
});
