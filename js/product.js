
const params = new URLSearchParams(location.search);
const slug = params.get('slug');

async function loadProducts(){ const res = await fetch('data/products.json'); return res.json(); }
function addToCart(item){
  const items = getCart();
  const key = i => `${i.id}-${i.size}-${i.color}`;
  const existing = items.find(i=> key(i)===key(item));
  if(existing){ existing.qty += item.qty; } else { items.push(item); }
  setCart(items);
  alert('Added to cart!');
}

function productHTML(p){
  const sizes = (p.sizes||[]).map(s=>`<button class="btn outline" data-size="${s}">${s}</button>`).join('');
  const colors = (p.colors||[]).map(c=>`<option value="${c}">${c}</option>`).join('');
  return `
  <div class="row" style="align-items:flex-start">
    <img src="${p.image}" alt="${p.title}" style="max-width:520px;width:100%;border-radius:12px;border:1px solid #eee"/>
    <div style="flex:1;min-width:280px">
      <h1 style="margin-top:0">${p.title}</h1>
      <div class="price">₹${p.price}</div>
      <p>${p.description||''}</p>

      <div style="margin:10px 0">
        <label>Color</label>
        <select id="color" class="select">${colors}</select>
      </div>
      <div style="margin:10px 0">
        <label>Size</label>
        <div id="size-wrap" class="row">${sizes}</div>
      </div>
      <div class="row">
        <input id="qty" class="input" type="number" min="1" value="1" style="width:100px"/>
        <button id="add" class="btn">Add to Cart</button>
      </div>
      <p><a href="size-guide.html">Size guide</a></p>
    </div>
  </div>`;
}

document.addEventListener('DOMContentLoaded', async ()=>{
  const list = await loadProducts();
  const p = list.find(x=>x.slug===slug) || list[0];
  const wrap = document.getElementById('product-wrap');
  wrap.innerHTML = productHTML(p);
  let selectedSize = (p.sizes||[])[0];
  document.querySelectorAll('#size-wrap button').forEach(btn=>{
    if(btn.textContent===selectedSize) btn.classList.remove('outline');
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('#size-wrap button').forEach(b=>b.classList.add('outline'));
      btn.classList.remove('outline');
      selectedSize = btn.dataset.size;
    });
  });
  document.getElementById('add').addEventListener('click', ()=>{
    const color = document.getElementById('color').value;
    const qty = Math.max(1, parseInt(document.getElementById('qty').value||'1',10));
    addToCart({ id:p.id, title:p.title, price:p.price, size:selectedSize, color, qty });
  });
});
