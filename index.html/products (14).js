/* الستايل مدمج هنا: حتى لو products.css ما اتبدلش يشتغل */
(function(){var css="/* ===== MKHARRM - أقسام المنتجات الجديدة (حطّه بعد style.css) ===== */\n.pv{direction:ltr;padding:84px 0;background:#fff;color:#2b2620;overflow:hidden}\n.pv--cream{background:#fcfaf6}\n.pv figure{margin:0}\n.pv img{display:block}\n.pv-head{text-align:center;margin:0 auto 48px;padding:0 20px}\n.pv-head h2,#ringsTitle{font-family:'Cinzel',serif;font-weight:400;font-size:2rem;letter-spacing:3px;color:#b59e6f!important;margin:0 0 10px}\n.pv-head p{font-family:'Cinzel',serif;font-size:.85rem;color:#8a8178;letter-spacing:1px;margin:0}\n.pv-head p.ar{font-family:'Amiri',serif;font-size:1.2rem;letter-spacing:0}\n.pv b{font-family:'Cinzel',serif;font-weight:400;font-size:.95rem;letter-spacing:1px;display:block}\n.pv span{font-size:.8rem;color:#8a8178;display:block;margin-top:3px}\n.pv-add{margin-top:10px;padding:8px 18px;background:transparent;border:1px solid #b59e6f;color:#8a6f45;font-family:'Cinzel',serif;font-size:.7rem;letter-spacing:1.5px;cursor:pointer;transition:background .25s,color .25s}\n.pv-add:hover,.pv-add:focus-visible{background:#b59e6f;color:#fff;outline:none}\n.pv-add:active{background:#8a735a;color:#fff}\n\n/* 1) شريط يمشي بروحه داخل إطار بحدود من الجهتين، والكتابة تحت الصورة */\n.pv-marquee{position:relative;max-width:1100px;margin:0 auto;overflow:hidden;background:#fff;border:1px solid #dccb9d;padding:22px 0}\n.pv-marquee::before,.pv-marquee::after{content:\"\";position:absolute;top:0;bottom:0;width:70px;z-index:2;pointer-events:none}\n.pv-marquee::before{left:0;background:linear-gradient(90deg,#fff,rgba(255,255,255,0))}\n.pv-marquee::after{right:0;background:linear-gradient(270deg,#fff,rgba(255,255,255,0))}\n.pv-track{display:flex;width:max-content;animation:pvScroll 45s linear infinite}\n.pv-marquee:hover .pv-track{animation-play-state:paused}\n.pv-m-item{position:static;flex:0 0 auto;width:210px;height:auto;margin:0 20px 0 0;overflow:visible;border-radius:0;text-align:center}\n.pv-m-item img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:2px;transition:none}\n.pv-m-item:hover img{transform:none}\n.pv-m-item figcaption{position:static;inset:auto;padding:14px 4px 4px;color:#2b2620;background:none}\n.pv-m-item b{color:#2b2620}\n.pv-m-item span{color:#8a8178}\n.pv-m-item .pv-add,.pv-m-item:hover .pv-add{opacity:1;transform:none;margin-top:10px;color:#8a6f45;border-color:#b59e6f}\n.pv-m-item .pv-add:hover{background:#b59e6f;color:#fff}\n@keyframes pvScroll{to{transform:translateX(-50%)}}\n\n/* 2) صور ثابتة: كروت صغيرة بإطار ذهبي والكتابة في النص */\n.pv-static{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;max-width:900px;margin:0 auto;padding:0 24px}\n.pv-static figure{background:#fff;padding:9px 9px 0;box-shadow:0 0 0 1px #dccb9d,0 14px 28px rgba(70,48,12,.08);text-align:center}\n.pv-static img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:0}\n.pv-static figcaption{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:14px 4px 16px}\n.pv-static .pv-add{margin-top:10px;width:100%}\n\n/* 3) عرض متبدل تلقائي */\n.pv-sp{display:grid;grid-template-columns:340px minmax(0,1fr);gap:40px;max-width:820px;margin:0 auto;padding:0 24px;align-items:center}\n.pv-sp-stage{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:4px;background:#efe9de}\n.pv-sp-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s ease}\n.pv-sp-stage img.on{opacity:1}\n.pv-sp-list{list-style:none;margin:0;padding:0}\n.pv-sp-item{position:relative;display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid #eadfca;cursor:pointer;opacity:.55;transition:opacity .3s}\n.pv-sp-item.active,.pv-sp-item:hover{opacity:1}\n.pv-sp-item>img{width:48px;height:48px;object-fit:cover;border-radius:50%}\n.pv-sp-item>div{flex:1}\n.pv-sp-item .pv-add{margin:0;display:none}\n.pv-sp-item.active .pv-add{display:block}\n.pv-sp-item::after{content:\"\";position:absolute;left:0;bottom:-1px;height:2px;width:0;background:#b59e6f}\n.pv-sp-item.active::after{animation:pvFill 4.5s linear forwards}\n.pv-sp:hover .pv-sp-item.active::after{animation-play-state:paused}\n@keyframes pvFill{to{width:100%}}\n\n/* 4) كروت فخمة: إطار ذهبي، خط أبيض داخل الصورة، ورفع خفيف عند المرور */\n.pv-kb{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;max-width:900px;margin:0 auto;padding:0 24px}\n.pv-kb figure{position:static;flex:none;overflow:visible;border:0;background:#fff;padding:10px 10px 0;text-align:center;cursor:default;box-shadow:0 0 0 1px #dccb9d,0 14px 28px rgba(70,48,12,.08);transition:transform .5s ease,box-shadow .5s ease}\n.pv-kb figure:hover{transform:translateY(-6px);box-shadow:0 0 0 1px #c9b37e,0 24px 40px rgba(70,48,12,.16)}\n.pv-kb img{position:static;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:0;transform:none;filter:none;animation:none;outline:1px solid rgba(255,255,255,.85);outline-offset:-8px;transition:none}\n.pv-kb figure:hover img{transform:none}\n.pv-kb figcaption{position:static;display:block;opacity:1;transform:none;background:none;padding:14px 4px 16px;pointer-events:auto;transition:none;z-index:auto;color:#2b2620}\n.pv-kb figcaption::before{content:\"\";display:block;width:28px;height:1px;background:#c9b37e;margin:0 auto 12px}\n.pv-kb b{color:#2b2620}\n.pv-kb span{color:#8a8178}\n.pv-kb .pv-add{margin-top:10px;width:100%;white-space:normal}\n\n/* 5) عرض دوّار: الكارت اللي في النص يكبر ويتبدل تلقائياً */\n.pv-swipe-wrap{position:relative;max-width:1000px;margin:0 auto;padding:0 24px}\n.pv-swipe{position:relative;height:450px}\n.pv-swipe figure{position:absolute;left:50%;top:0;width:250px;background:#fff;padding:9px;box-shadow:0 0 0 1px #dccb9d,0 24px 44px rgba(70,48,12,.16);cursor:pointer;transform:translateX(-50%);transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .8s}\n.pv-swipe img{width:100%;aspect-ratio:4/5;object-fit:cover}\n.pv-swipe figcaption{position:absolute;top:100%;left:0;right:0;display:block;text-align:center;padding-top:20px;opacity:0;transition:opacity .5s}\n.pv-swipe figure.on figcaption{opacity:1}\n.pv-swipe .pv-add{margin-top:10px}\n.pv-arrow{position:absolute;top:140px;z-index:20;width:44px;height:44px;border-radius:50%;border:1px solid #b59e6f;background:rgba(255,255,255,.92);color:#8a6f45;font-size:24px;line-height:1;cursor:pointer}\n.pv-arrow:hover{background:#b59e6f;color:#fff}\n.pv-arrow.prev{left:12px}.pv-arrow.next{right:12px}\n\n/* 6) خواتم: نفس طريقة القسم 4، ألواح تتوسع وتتبدل تلقائياً */\n.pv-arches{display:flex;gap:10px;height:440px;max-width:1000px;margin:0 auto;padding:0 24px}\n.pv-arches figure{position:relative;flex:1;min-width:0;overflow:hidden;background:#e9e1d1;text-align:left;cursor:pointer;transition:flex .8s cubic-bezier(.2,.7,.2,1)}\n.pv-arches figure.active{flex:3.2}\n.pv-arch{position:absolute;inset:0;aspect-ratio:auto;border-radius:0;box-shadow:none;animation:none!important;overflow:hidden}\n.pv-arch img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 1.4s ease}\n.pv-arches figure.active .pv-arch img{transform:scale(1)}\n.pv-arch img{transition:transform 1.4s ease,filter .8s ease}\n.pv-arches figure:not(.active) .pv-arch img{filter:blur(3px) brightness(.92)}\n.pv-arches figcaption{position:absolute;left:0;right:0;bottom:0;z-index:1;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:center;padding:14px 18px;background:rgba(255,255,255,.95);opacity:0;transform:translateY(14px);transition:opacity .5s,transform .5s;pointer-events:none}\n.pv-arches figure.active figcaption{opacity:1;transform:none;transition-delay:.25s;pointer-events:auto}\n.pv-arches b{grid-column:1;color:#2b2620}\n.pv-arches span{grid-column:1;color:#8a8178}\n.pv-arches .pv-add{grid-column:2;grid-row:1/3;margin:0;width:auto;white-space:nowrap}\n\n/* رسالة الإضافة للسلة */\n.pv-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);background:#2b2620;color:#e6d3a3;font-family:'Cinzel',serif;font-size:.8rem;letter-spacing:1px;padding:12px 22px;border-radius:4px;opacity:0;pointer-events:none;transition:.35s;z-index:9999}\n.pv-toast.show{opacity:1;transform:translate(-50%,0)}\n\n/* موبايل وتابلت */\n@media(max-width:992px){\n  .pv{padding:68px 0}\n  .pv-static{grid-template-columns:repeat(2,1fr);gap:24px;max-width:520px}\n  .pv-kb{grid-template-columns:repeat(2,1fr);gap:24px;max-width:520px}\n  .pv-sp{grid-template-columns:1fr;gap:24px}\n  .pv-sp-stage{aspect-ratio:1/1;width:100%;max-width:340px;margin:0 auto}\n  .pv-sp-list{width:100%;max-width:460px;margin:0 auto}\n}\n@media(max-width:600px){\n  .pv{padding:52px 0}\n  .pv-head{margin-bottom:30px}\n  .pv-head h2,#ringsTitle{font-size:1.45rem;letter-spacing:2px}\n  .pv-head p{font-size:.75rem}\n  .pv-head p.ar{font-size:1.05rem}\n  .pv b{font-size:.85rem}\n  .pv span{font-size:.75rem}\n  .pv-add{min-height:40px;padding:8px 14px;font-size:.65rem}\n  .pv-marquee{margin:0 14px;padding:16px 0}\n  .pv-marquee::before,.pv-marquee::after{width:36px}\n  .pv-m-item{width:160px;margin-right:14px}\n  .pv-static{gap:26px 12px;padding:0 14px}\n  .pv-static .pv-add{margin-top:10px;width:100%}\n  .pv-sp{padding:0 14px}\n  .pv-sp-item{gap:12px;padding:12px 0}\n  .pv-sp-item>img{width:48px;height:48px}\n  .pv-kb{gap:22px 12px;padding:0 14px}\n  .pv-swipe{height:360px}\n  .pv-swipe figure{width:200px}\n  .pv-arrow{display:none}\n  .pv-arches{flex-direction:column;height:auto;gap:8px;padding:0 14px}\n  .pv-arches figure,.pv-arches figure.active{flex:none;transition:height .6s ease}\n  .pv-arches figure{height:64px}\n  .pv-arches figure.active{height:340px}\n  .pv-arches figcaption{padding:12px 14px}\n  .pv-toast{width:calc(100% - 32px);text-align:center;bottom:16px}\n}\n@media(prefers-reduced-motion:reduce){\n  .pv-track,.pv-kb img,.pv-arch{animation:none}\n  .pv-marquee{overflow-x:auto}\n}\n";var st=document.getElementById('pv-style');if(!st){st=document.createElement('style');st.id='pv-style';(document.head||document.documentElement).appendChild(st);}st.textContent=css;})();

/* كل قسم داخل دالة لحاله باش ما يتخربطوش في بعض */

/* السلة */
(function () {
  var badge = document.querySelector('.header-icons .badge');
  var toast = document.querySelector('.pv-toast');
  var count = 0, timer;
  function addToCart(name) {
    count++;
    if (badge) badge.textContent = count;
    if (toast) {
      toast.textContent = name + ' added to cart';
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
    }
  }
  window.addToCart = addToCart;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.pv-add');
    if (!b) return;
    addToCart(b.dataset.name || 'Item');
  });
})();

/* القسم 3: عرض يتبدل تلقائي (بمؤقت، مش معتمد على الأنيميشن) */
(function () {
  var sp = document.querySelector('.pv-sp');
  if (!sp) return;
  var items = [].slice.call(sp.querySelectorAll('.pv-sp-item'));
  var imgs = [].slice.call(sp.querySelectorAll('.pv-sp-stage img'));
  var cur = 0, timer;
  function show(i) {
    cur = i;
    items.forEach(function (el, k) { el.classList.toggle('active', k === i); });
    imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
  }
  function start() {
    clearInterval(timer);
    timer = setInterval(function () { show((cur + 1) % items.length); }, 4500);
  }
  function stop() { clearInterval(timer); }
  items.forEach(function (el, k) {
    el.addEventListener('click', function () { show(k); });
  });
  sp.addEventListener('mouseenter', stop);
  sp.addEventListener('mouseleave', start);
  sp.addEventListener('touchstart', stop, { passive: true });
  sp.addEventListener('touchend', start);
  show(0);
  start();
})();

/* القسم 6: ألواح تتوسع */
['.pv-arches'].forEach(function (sel) {
  var kb = document.querySelector(sel);
  if (!kb) return;
  var ps = [].slice.call(kb.children), cur = 0, tm;
  function act(i) { cur = i; ps.forEach(function (p, x) { p.classList.toggle('active', x === i); }); }
  var reduce = false;
  function run() { clearInterval(tm); if (!reduce) tm = setInterval(function () { act((cur + 1) % ps.length); }, 4200); }
  function stop() { clearInterval(tm); }
  ps.forEach(function (p, i) {
    p.addEventListener('mouseenter', function () { act(i); });
    p.addEventListener('click', function () { act(i); });
  });
  kb.addEventListener('mouseenter', stop);
  kb.addEventListener('mouseleave', run);
  kb.addEventListener('touchstart', stop, { passive: true });
  kb.addEventListener('touchend', run);
  act(0); run();
});

/* القسم 5: عرض دوّار */
(function () {
  var cf = document.querySelector('.pv-swipe-wrap');
  if (!cf) return;
  var row = cf.querySelector('.pv-swipe');
  var cards = [].slice.call(row.querySelectorAll('figure'));
  var n = cards.length, cur = 0, auto;
  function render() {
    var w = cards[0].offsetWidth;
    cards.forEach(function (c, i) {
      var d = (i - cur + n) % n;
      if (d > n / 2) d -= n;
      var far = Math.abs(d) > 1;
      c.classList.toggle('on', d === 0);
      c.style.zIndex = 10 - Math.abs(d);
      c.style.opacity = far ? 0 : (d === 0 ? 1 : 0.55);
      c.style.pointerEvents = far ? 'none' : 'auto';
      c.style.transform = 'translateX(calc(-50% + ' + (d * w * 0.72) + 'px)) scale(' + (d === 0 ? 1 : 0.8) + ')';
    });
  }
  function go(i) { cur = (i + n) % n; render(); }
  var reduce = false;
  function start() { clearInterval(auto); if (!reduce) auto = setInterval(function () { go(cur + 1); }, 3800); }
  function stop() { clearInterval(auto); }
  cards.forEach(function (c, i) { c.addEventListener('click', function () { go(i); }); });
  cf.querySelector('.prev').addEventListener('click', function () { go(cur - 1); });
  cf.querySelector('.next').addEventListener('click', function () { go(cur + 1); });
  cf.addEventListener('mouseenter', stop);
  cf.addEventListener('mouseleave', start);
  cf.addEventListener('touchstart', stop, { passive: true });
  cf.addEventListener('touchend', start);
  window.addEventListener('resize', render);
  render(); start();
})();
