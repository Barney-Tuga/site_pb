// shim: proxy to js/app.js functions
if (window.location.pathname.endsWith('/produtos.html') || document.querySelector('.produtos-grid') || document.querySelector('.product-grid')) {
  // load the products from API via the existing app.js logic
  (function(){
    const s = document.createElement('script'); s.src = 'js/app.js'; document.body.appendChild(s);
  })();
}
