// include-header.js
// Generic include loader for elements with data-include="name" (e.g. header, footer)
(function(){
  // Compute a sensible base URL for partials. We prefer the location of this script
  // (so partials can be found relative to the served site or when opened locally).
  function computeBase(){
    try{
      // Find the currently executing script (best-effort)
      const script = document.querySelector('script[src$="include-header.js"]') || document.currentScript;
      if(script && script.src){
        // Remove trailing /js/include-header.js (or just /include-header.js) to get base
        return script.src.replace(/\/js\/include-header(\.js)?$/,'');
      }
    }catch(e){/* ignore */}
    // Fallback: use current location directory
    const loc = window.location.href.split('/');
    loc.pop();
    return loc.join('/');
  }

  async function fetchWithFallback(name){
    const base = computeBase();
    const candidates = [
      // try relative to the script base (works when served under /site or when opened locally)
      `${base}/partials/${name}.html`,
      // try a local relative path (works when the page is at the site root)
      `./partials/${name}.html`,
      `partials/${name}.html`,         // relative (legacy)
      `/site/partials/${name}.html`,  // absolute when site is mounted at /site
      `/partials/${name}.html`        // absolute fallback
    ];
    for(const p of candidates){
      try{
        const res = await fetch(p, { cache: 'no-store' });
        if(res && res.ok){
          logDebug(`[include] fetched ${p}`);
          return await res.text();
        } else {
          logDebug(`[include] ${p} returned ${res ? res.status : 'no-response'}`);
        }
      }catch(e){
        logDebug(`[include] failed to fetch ${p}: ${e.message}`);
      }
    }
    throw new Error('All fetch attempts failed for ' + name);
  }

  async function loadIncludes(){
    const placeholders = document.querySelectorAll('[data-include]');
    if(!placeholders.length) return;
    ensureDebugUI();
    for(const el of placeholders){
      const name = el.getAttribute('data-include');
      if(!name) continue;
      try{
        const html = await fetchWithFallback(name);
        el.innerHTML = html;
        logDebug(`[include] inserted ${name}`);
        if(name === 'header' && window.initMegaMenu) window.initMegaMenu();
      }catch(err){
        logDebug(`[include] Could not load include for ${name}: ${err.message}`);
      }
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', loadIncludes);
  else loadIncludes();
})();

// --- debug UI helpers (visible on the page) ---
function ensureDebugUI(){
  if(document.getElementById('include-debug')) return;
  const d = document.createElement('div');
  d.id = 'include-debug';
  d.style.position = 'fixed';
  d.style.right = '12px';
  d.style.bottom = '12px';
  d.style.background = 'rgba(0,0,0,0.7)';
  d.style.color = '#fff';
  d.style.fontSize = '12px';
  d.style.padding = '8px 10px';
  d.style.borderRadius = '6px';
  d.style.zIndex = '99999';
  d.style.maxWidth = '320px';
  d.style.maxHeight = '220px';
  d.style.overflow = 'auto';
  d.innerText = 'include-debug:';
  document.body.appendChild(d);
}

function logDebug(msg){
  try{ console.debug(msg); }catch(e){}
  const d = document.getElementById('include-debug');
  if(d) d.innerText += '\n' + msg;
}
