(() => {
  if(new URLSearchParams(location.search).has('plain'))return;
  const scale = Number(new URLSearchParams(location.search).get('scale')) / 100;
  if (![1.25, 1.3, 1.5, 2].includes(scale)) return;
  document.documentElement.classList.add('large-type');
  const phone = document.querySelector('.phone');
  if (!phone) return;
  let bar
  const reserve=new ResizeObserver(()=>{
    if(bar?.isConnected)phone.style.setProperty('--bar351',Math.ceil(phone.getBoundingClientRect().bottom-bar.getBoundingClientRect().top+4)+'px')
  })
  const sizes = new Map();
  function apply() {
    const next=phone.querySelector('.tabbar')
    if(bar!==next){reserve.disconnect();bar=next;if(bar)reserve.observe(bar)}

    for (const [node, original] of sizes) {
      if (node.isConnected) node.style.fontSize = original;
    }
    sizes.clear();
    const nodes = [...document.querySelectorAll(".phone,.phone *,body>dialog,body>dialog *")].filter(n => n instanceof HTMLElement);
    const pixels = nodes.map(n => parseFloat(getComputedStyle(n).fontSize));
    nodes.forEach((n, i) => { sizes.set(n, n.style.fontSize); n.style.fontSize = pixels[i] * scale + 'px'; });
  }
  apply();
  window.addEventListener('resize',apply);
  new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});
})();
