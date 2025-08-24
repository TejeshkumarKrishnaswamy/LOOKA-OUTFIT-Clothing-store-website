
function formatINR(x){ return '₹' + x.toFixed(0); }

function render(){
  const root = document.getElementById('cart-root');
  const items = getCart();
  if(!items.length){
    root.innerHTML = `<p>Your cart is empty. <a class="btn" href="shop.html">Shop tees</a></p>`;
    updateCartPill();
    return;
  }
  let html = `<table class="table"><thead><tr><th>Item</th><th>Options</th><th>Qty</th><th>Price</th><th></th></tr></thead><tbody>`;
  items.forEach((i,idx)=>{
    html += `<tr>
      <td>${i.title}</td>
      <td>${i.color} • ${i.size}</td>
      <td><input type="number" min="1" value="${i.qty}" data-idx="${idx}" class="input qty" style="width:90px"/></td>
      <td>${formatINR(i.price*i.qty)}</td>
      <td><button class="btn outline rm" data-idx="${idx}">Remove</button></td>
    </tr>`;
  });
  html += `</tbody></table>`;
  const subtotal = cartSubtotal();
  const shipping = subtotal>=999 ? 0 : 79;
  const total = subtotal + shipping;
  html += `<div style="margin-top:16px">
    <p>Subtotal: <b>${formatINR(subtotal)}</b></p>
    <p>Shipping: <b>${formatINR(shipping)}</b> <span class="muted">(Free over ₹999)</span></p>
    <p>Total: <b>${formatINR(total)}</b></p>
    <div class="row">
      <a class="btn" href="checkout.html">Checkout</a>
      <a class="btn outline" href="shop.html">Continue shopping</a>
    </div>
  </div>`;
  root.innerHTML = html;
  document.querySelectorAll('.qty').forEach(inp=>{
    inp.addEventListener('input', ()=>{
      const idx = Number(inp.dataset.idx);
      const items = getCart(); items[idx].qty = Math.max(1, Number(inp.value||1)); setCart(items); render();
    });
  });
  document.querySelectorAll('.rm').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const idx = Number(btn.dataset.idx);
      const items = getCart(); items.splice(idx,1); setCart(items); render();
    });
  });
  updateCartPill();
}

document.addEventListener('DOMContentLoaded', render);
