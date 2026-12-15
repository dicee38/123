(() => {
  const scale = Number(new URLSearchParams(location.search).get('scale')) / 100;
  if (![1.25, 1.5, 2].includes(scale)) return;
  document.documentElement.classList.add('large-type');
  const phone = document.querySelector('.phone');
  if (!phone) return;
  const sizes = new Map();
  function apply() {
    for (const [node, original] of sizes) {
      if (node.isConnected) node.style.fontSize = original;
    }
    sizes.clear();
    const nodes = [phone, ...phone.querySelectorAll('*')].filter(n => n instanceof HTMLElement);
    const pixels = nodes.map(n => parseFloat(getComputedStyle(n).fontSize));
    nodes.forEach((n, i) => { sizes.set(n, n.style.fontSize); n.style.fontSize = pixels[i] * scale + 'px'; });
  }
  apply();
  new MutationObserver(apply).observe(phone,{childList:true,subtree:true});
})();
