
const $ = (s,scope=document)=>scope.querySelector(s);
const $$ = (s,scope=document)=>scope.querySelectorAll(s);
const CART_KEY = 'LOOKA OUTFIT_cart';

function getCart(){ try { return JSON.parse(localStorage.getItem(CART_KEY))||[] } catch(e){ return [] } }
function setCart(items){ localStorage.setItem(CART_KEY, JSON.stringify(items)); updateCartPill(); }
function cartCount(){ return getCart().reduce((a,i)=>a+Number(i.qty||1),0) }
function cartSubtotal(){ return getCart().reduce((a,i)=>a+(i.price*Number(i.qty||1)),0) }
function updateCartPill(){
  const el = $('#cart-count'); if(!el) return;
  el.textContent = cartCount();
}
document.addEventListener('DOMContentLoaded', ()=>{
  updateCartPill();
  const y = $('#year'); if(y){ y.textContent = new Date().getFullYear(); }
});
