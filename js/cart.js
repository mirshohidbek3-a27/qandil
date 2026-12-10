(() => {
const KEY='lumora_cart_v1';
let cart=JSON.parse(localStorage.getItem(KEY)||'[]');
const save=()=>{localStorage.setItem(KEY,JSON.stringify(cart));renderCart();};
const money=n=>new Intl.NumberFormat('uz-UZ').format(n)+' so‘m';
function add(id,qty=1){const p=LUMORA_PRODUCTS.find(x=>x.id===Number(id));if(!p)return;const row=cart.find(x=>x.id===p.id);if(row)row.qty+=qty;else cart.push({id:p.id,qty});save();toast('Mahsulot savatchaga qo‘shildi');}
function change(id,delta){const row=cart.find(x=>x.id===Number(id));if(!row)return;row.qty=Math.max(1,row.qty+delta);save();}
function remove(id){cart=cart.filter(x=>x.id!==Number(id));save();}
function clear(){cart=[];save();}
function total(){return cart.reduce((s,row)=>{const p=LUMORA_PRODUCTS.find(x=>x.id===row.id);return s+(p?p.price*row.qty:0)},0)}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0);document.getElementById('cartCount').textContent=count;
 document.getElementById('cartTotal').textContent=money(total());
 const host=document.getElementById('cartItems');
 if(!cart.length){host.innerHTML='<p class="empty-state">Savatchangiz hozircha bo‘sh.</p>';return;}
 host.innerHTML=cart.map(row=>{const p=LUMORA_PRODUCTS.find(x=>x.id===row.id);if(!p)return '';return `<div class="cart-row"><img src="${p.image}" alt="${escapeHtml(p.name)}"><div><h4>${escapeHtml(p.name)}</h4><small>${money(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${row.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="O‘chirish">×</button></div>`}).join('');
 host.querySelectorAll('[data-qty]').forEach(b=>b.addEventListener('click',()=>change(b.dataset.qty,Number(b.dataset.delta))));
 host.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>remove(b.dataset.remove)));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
window.LumoraCart={add,change,remove,clear,total,get:()=>cart.map(x=>({...x})),render:renderCart,money};
document.addEventListener('DOMContentLoaded',renderCart);
})();