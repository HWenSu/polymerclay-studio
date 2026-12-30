const CACHE = 'clay-studio-ae4f9237d1c2';
const FILES = ["./","assets/App-BdgnUZ3Q.js","assets/BeadsPage-yb_nB-IM.js","assets/CanePage-B-_imPqo.js","assets/CardPage-egYqKmX0.js","assets/CarePage-BCj_z-Rz.js","assets/CatalogPage-f_r6DRkb.js","assets/ClipPage-l-RDY40i.js","assets/FamilyPage-CZTllcuO.js","assets/FinderDialog-CGHVr20h.js","assets/FitPage-CPEHcqnu.js","assets/FollowPage-hYi81Tsf.js","assets/GuidePage-PWtaDnBK.js","assets/HistoryPanel-BX_yqUNY.js","assets/HomeDialog-B0a1aJUV.js","assets/HowToDialog-DhgQTcHB.js","assets/IncomePage-ChakLa5f.js","assets/LessonPage-B0rJ4Ydf.js","assets/LibraryDialog-Dqk-XGJe.js","assets/ListingPage-iKDvyDe1.js","assets/LogPage-D6D0f0zC.js","assets/LookPage-D2PW3ZJS.js","assets/MarketPage-Cjq38RbC.js","assets/MixPage-vjGAb72s.js","assets/NestPage-BCcdZ2vv.js","assets/OrderForm-ND6VF_di.js","assets/OrderPage-UO40R9hR.js","assets/OrderSetupPage-Dz_SEy2V.js","assets/OrdersPage-OYzTrP4Y.js","assets/PackagePage-DDpXeCHb.js","assets/PaintPage-mtAi1KYu.js","assets/PalettePage-elU0nR3P.js","assets/PassportPage-DdTW2qU2.js","assets/PatternPage-B4hMlzP2.js","assets/PlanPage-DAuh9c0z.js","assets/PlatePage-CGVWyG-K.js","assets/PricePage-B9JpXQDb.js","assets/PrintPage-8SFCaDed.js","assets/ProductPage-yHI14lz7.js","assets/ProjectPage-qgRsGNR0.js","assets/ReportPage-B-AUWLE3.js","assets/ResinPage-DQrXNKVK.js","assets/SeamlessPage-D4wvIQCI.js","assets/SeriesPage-CdX4sdyd.js","assets/SettingsDialog-DN19j2cJ.js","assets/ShrinkPage-CVrOsMow.js","assets/SilhouettePage-C1uoMN5C.js","assets/SketchPad-CgxI6iQw.js","assets/StockPage-Cq40OHVY.js","assets/SwatchPage-BuNUpgwx.js","assets/TilePage-DV67WLs4.js","assets/TodayPage-C0UU4P_X.js","assets/TroublePage-DsnoV_We.js","assets/VariantsPage-t89hDe7t.js","assets/Viewport-BZ5ZHZAC.js","assets/WearPage-BwJEfQhp.js","assets/WelcomeDialog-Bg4Mk8Qn.js","assets/WorksheetDialog-DlldHB1q.js","assets/WorkshopDialog-541yH-TB.js","assets/__vite-browser-external-BY0eM3c6.js","assets/build-DZgFFJPq.js","assets/cane-BS8gRW5f.js","assets/care-C5zHqyI5.js","assets/color-CU0a1oPL.js","assets/designInfo-Bs6oA0mX.js","assets/facts-By5AbEfj.js","assets/gaps.worker-Bnz65_-f.js","assets/geometry.worker-BIRt7rza.js","assets/guide-DI-T5hrK.js","assets/howto-E1Zx9OZ8.js","assets/id-DNNI0D1T.js","assets/index-CMNkWQlX.js","assets/index-CqhoYpWU.css","assets/library-D-DZLyw-.js","assets/listing-Bul4tJjY.js","assets/logs-CWPVo_Ng.js","assets/manifold-BjgfFrW-.wasm","assets/market-1YZt5gch.js","assets/orders-dkedpGHR.js","assets/pattern-ZXTYb6ia.js","assets/pictures-CKc88kWZ.js","assets/price-DIASdPUu.js","assets/printing-BNKSFZQW.js","assets/projects-i9iLOBLV.js","assets/recipes-BBFyRZ3k.js","assets/recorder-BxRKs1Up.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/scene-D6Pn1hri.js","assets/seamless-3_01dINJ.js","assets/stock-DkpoeXLa.js","assets/swatches-4n6MEq5a.js","assets/sync-CtVt7SwY.js","assets/thin.worker-C-gDHLmb.js","assets/thumbnail-B8HPlhJL.js","assets/todayState-BAOhwPEP.js","assets/ui-D280Z6ZR.js","assets/undo-ACRnMgUj.js","assets/useMold-DBaPKuBo.js","clay-test-pack.zip","icon-192.png","icon-512.png","manifest.webmanifest"];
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
