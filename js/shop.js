
async function loadProducts(){
  const res = await fetch('data/products.json'); return res.json();
}
function cardHTML(p){
  return `
    <a href="product.html?slug=${p.slug}" class="card">
      <img src="${p.image}" alt="${p.title}"/>
      <div class="p">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;font-size:18px">${p.title}</h3>
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        </div>
        <div class="price">₹${p.price}</div>
      </div>
    </a>`;
}
function renderGrid(list, id='shop-grid'){
  const wrap = document.getElementById(id); if(!wrap) return;
  wrap.innerHTML = list.map(cardHTML).join('');
}
document.addEventListener('DOMContentLoaded', async ()=>{
  const products = await loadProducts();
  const shopGrid = document.getElementById('shop-grid');
  const featured = document.getElementById('featured-grid');
  if(featured){ renderGrid(products.slice(0,4), 'featured-grid'); }
  if(shopGrid){
    renderGrid(products);
    const q = document.getElementById('q');
    const sizeSel = document.getElementById('filter-size');
    function apply(){
      const term = (q?.value||'').toLowerCase();
      const size = sizeSel?.value||'';
      const filtered = products.filter(p=>{
        const text = (p.title + ' ' + p.colors.join(' ') + ' ' + (p.description||'')).toLowerCase();
        const okQ = !term || text.includes(term);
        const okS = !size || (p.sizes||[]).includes(size);
        return okQ && okS;
      });
      renderGrid(filtered);
    }
    q?.addEventListener('input', apply);
    sizeSel?.addEventListener('change', apply);
  }
});
