
function formatINR(x){ return '₹' + x.toFixed(0); }
function encode(s){ return encodeURIComponent(s); }

function render(){
  const root = document.getElementById('checkout-root');
  const items = getCart();
  if(!items.length){ root.innerHTML = `<p>Your cart is empty.</p>`; return; }
  const subtotal = cartSubtotal();
  const shipping = subtotal>=999 ? 0 : 79;
  const total = subtotal + shipping;

  const lines = items.map(i=>`• ${i.title} (${i.color}/${i.size}) x${i.qty} = ₹${i.price*i.qty}`).join('%0A');
  const msg = `New order:%0A${lines}%0A%0ASubtotal: ₹${subtotal}%0AShipping: ₹${shipping}%0ATotal: ₹${total}%0A%0AName: %7Bname%7D%0APhone: %7Bphone%7D%0AAddress: %7Baddress%7D%0A${Date()}`;
  const whatsapp = `https://wa.me/91XXXXXXXXXX?text=${msg}`; // TODO: replace with your number

  root.innerHTML = `
  <div class="row" style="align-items:flex-start">
    <div style="flex:2;min-width:300px">
      <h3>Shipping details</h3>
      <form id="form" class="row">
        <input class="input" id="name" placeholder="Full name" required/>
        <input class="input" id="phone" placeholder="Phone" required/>
        <input class="input" id="email" type="email" placeholder="Email (for updates)"/>
        <input class="input" id="address" placeholder="Address line 1" required/>
        <input class="input" id="address2" placeholder="Address line 2"/>
        <div class="row" style="width:100%">
          <input class="input" id="city" placeholder="City" style="flex:1" required/>
          <input class="input" id="state" placeholder="State" style="flex:1" required/>
          <input class="input" id="pin" placeholder="Pincode" style="flex:1" required/>
        </div>
        <div class="notice">Payment: <b>Cash on Delivery</b> by default for this starter. To accept online payments on a static site, create a Razorpay <b>Payment Button</b> for each product and place it on the product page.</div>
        <div class="row">
          <button class="btn" type="submit">Place order (COD)</button>
          <a class="btn outline" id="whatsapp" target="_blank" rel="noopener">Send order via WhatsApp</a>
        </div>
      </form>
    </div>
    <div style="flex:1">
      <h3>Order summary</h3>
      <ul>${items.map(i=>`<li>${i.title} — ${i.color}/${i.size} × ${i.qty} <b style="float:right">${formatINR(i.price*i.qty)}</b></li>`).join('')}</ul>
      <p>Subtotal <b style="float:right">${formatINR(subtotal)}</b></p>
      <p>Shipping <b style="float:right">${formatINR(shipping)}</b></p>
      <hr/>
      <p>Total <b style="float:right">${formatINR(total)}</b></p>
    </div>
  </div>`;

  const form = document.getElementById('form');
  const wa = document.getElementById('whatsapp');
  function buildWA(){
    const name = encode($('#name').value);
    const phone = encode($('#phone').value);
    const addr = encode(`${$('#address').value}, ${$('#address2').value}, ${$('#city').value}, ${$('#state').value} - ${$('#pin').value}`);
    wa.href = `https://wa.me/91XXXXXXXXXX?text=${`New order:%0A${lines}%0A%0ASubtotal: ₹${subtotal}%0AShipping: ₹${shipping}%0ATotal: ₹${total}%0A%0AName: ${name}%0APhone: ${phone}%0AAddress: ${addr}%0A${Date()}`}`;
  }
  ['name','phone','address','address2','city','state','pin'].forEach(id=> $('#'+id).addEventListener('input', buildWA));
  buildWA();

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Order placed (demo). We will contact you to confirm.'); 
    localStorage.removeItem(CART_KEY); updateCartPill(); location.href='index.html';
  });
}

document.addEventListener('DOMContentLoaded', render);
