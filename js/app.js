(() => {
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const categoryNames={'luxury':'Luxury Chandeliers','modern':'Modern Chandeliers','crystal':'Crystal Chandeliers','led':'LED Chandeliers','classic':'Classic Chandeliers','ceiling':'Ceiling Lights','pendant':'Pendant Lights','minimal':'Minimalist Lighting'};
let favorites=JSON.parse(localStorage.getItem('lumora_favorites')||'[]'),onlyFav=false;
const money=LumoraCart.money;
window.toast=(msg)=>{const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window._toastTimer);window._toastTimer=setTimeout(()=>t.classList.remove('show'),2200)};
function escape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderCategories(){
 $('#categoryGrid').innerHTML=Object.entries(categoryNames).map(([key,name],i)=>`<button class="category-card" data-category="${key}"><span>0${i+1}</span><strong>${name}</strong><small>EXPLORE COLLECTION ↗</small></button>`).join('');
 $('#categoryFilter').innerHTML='<option value="all">Barcha kategoriyalar</option>'+Object.entries(categoryNames).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
 $$('#categoryGrid [data-category]').forEach(b=>b.onclick=()=>{$('#categoryFilter').value=b.dataset.category;renderProducts();$('#catalog').scrollIntoView({behavior:'smooth'});});
}
function renderProducts(){
 const q=$('#searchInput').value.trim().toLowerCase(),cat=$('#categoryFilter').value,sort=$('#sortSelect').value;
 let list=LUMORA_PRODUCTS.filter(p=>(!q||(p.name+' '+p.categoryLabel+' '+p.description).toLowerCase().includes(q))&&(cat==='all'||p.category===cat)&&(!onlyFav||favorites.includes(p.id)));
 if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
 $('#productTotal').textContent=`${list.length} PRODUCTS`;$('#emptyState').hidden=!!list.length;
 $('#productGrid').innerHTML=list.map(p=>`<article class="product-card"><div class="product-image" data-detail="${p.id}"><img loading="lazy" src="${p.image}" alt="${escape(p.name)}"></div><button class="heart-btn ${favorites.includes(p.id)?'active':''}" data-fav="${p.id}" aria-label="Sevimlilarga qo‘shish">${favorites.includes(p.id)?'♥':'♡'}</button><div class="product-info"><span class="product-category">${p.categoryLabel}</span><h3>${escape(p.name)}</h3><p>${escape(p.description)}</p><div class="price-row"><span class="price">${money(p.price)}</span><span class="rating">★★★★★</span></div><div class="card-actions"><button data-detail="${p.id}">Batafsil</button><button data-add="${p.id}">+ Savatcha</button></div></div></article>`).join('');
 $$('#productGrid [data-add]').forEach(b=>b.onclick=()=>LumoraCart.add(b.dataset.add));
 $$('#productGrid [data-fav]').forEach(b=>b.onclick=()=>toggleFav(Number(b.dataset.fav)));
 $$('#productGrid [data-detail]').forEach(b=>b.onclick=()=>openDetail(Number(b.dataset.detail)));
 $('#favCount').textContent=favorites.length;$('#showFav').classList.toggle('active',onlyFav);
}
function toggleFav(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem('lumora_favorites',JSON.stringify(favorites));renderProducts();toast(favorites.includes(id)?'Sevimlilarga qo‘shildi':'Sevimlilardan olib tashlandi');}
function openDetail(id){const p=LUMORA_PRODUCTS.find(x=>x.id===id);if(!p)return;$('#productDetail').innerHTML=`<div class="detail-layout"><img src="${p.image}" alt="${escape(p.name)}"><div class="detail-copy"><span class="product-category">${p.categoryLabel}</span><h2>${escape(p.name)}</h2><div class="price">${money(p.price)}</div><p>${escape(p.description)}</p><div class="specs"><div><small>Material</small>${p.material}</div><div><small>Rang</small>${p.color}</div><div><small>O‘lcham</small>${p.dimensions}</div><div><small>Lampochka</small>${p.bulb}</div><div><small>Kafolat</small>${p.warranty}</div><div><small>Mavjudligi</small> Mavjud</div></div><div class="detail-buy"><input id="detailQty" type="number" min="1" max="20" value="1"><button class="gold-btn" id="detailAdd">Savatchaga qo‘shish ↗</button></div></div></div>`;
 $('#detailAdd').onclick=()=>{const qty=Math.max(1,Math.min(20,Number($('#detailQty').value)||1));LumoraCart.add(id,qty);closeModal('#productModal');};showModal('#productModal');}
function showModal(id){$('#overlay').classList.add('show');$(id).classList.add('show');}
function closeModal(id){$(id).classList.remove('show');if(!$('.modal.show')&&!$('#cartDrawer').classList.contains('open'))$('#overlay').classList.remove('show');}
function openCart(){$('#overlay').classList.add('show');$('#cartDrawer').classList.add('open');LumoraCart.render();}
function closeAll(){$$('.modal').forEach(m=>m.classList.remove('show'));$('#cartDrawer').classList.remove('open');$('#overlay').classList.remove('show');}
function setTheme(t){document.body.classList.toggle('light',t==='light');localStorage.setItem('lumora_theme',t);$('#themeToggle').textContent=t==='light'?'☾':'☼';}
function setLanguage(lang){localStorage.setItem('lumora_lang',lang);const dict=LUMORA_TRANSLATIONS[lang]||LUMORA_TRANSLATIONS.uz;$$('[data-i18n]').forEach(el=>{const v=dict[el.dataset.i18n];if(v)el.textContent=v});$$('[data-i18n-placeholder]').forEach(el=>{const v=dict[el.dataset.i18nPlaceholder];if(v)el.placeholder=v});}
document.addEventListener('DOMContentLoaded',()=>{
 renderCategories();renderProducts();
 $('#searchInput').addEventListener('input',renderProducts);$('#categoryFilter').onchange=renderProducts;$('#sortSelect').onchange=renderProducts;
 $('#showFav').onclick=()=>{onlyFav=!onlyFav;renderProducts()};$('#favNav').onclick=()=>{onlyFav=true;renderProducts();$('#catalog').scrollIntoView({behavior:'smooth'})};
 $('#cartOpen').onclick=openCart;$('#overlay').onclick=closeAll;$$('[data-close]').forEach(b=>b.onclick=closeAll);
 $('#clearCart').onclick=()=>{LumoraCart.clear();toast('Savatcha tozalandi')};
 $('#themeToggle').onclick=()=>setTheme(document.body.classList.contains('light')?'dark':'light');
 $('#language').value=localStorage.getItem('lumora_lang')||'uz';$('#language').onchange=e=>setLanguage(e.target.value);setLanguage($('#language').value);
 setTheme(localStorage.getItem('lumora_theme')||'dark');
 $('#menuToggle').onclick=()=>$('#mainNav').classList.toggle('open');$$('#mainNav a').forEach(a=>a.onclick=()=>$('#mainNav').classList.remove('open'));
 $('#checkoutOpen').onclick=()=>{if(!LumoraCart.get().length){toast('Avval savatchaga mahsulot qo‘shing');return;}$('#checkoutTotal').textContent=money(LumoraCart.total());$('#cartDrawer').classList.remove('open');showModal('#checkoutModal');};
});
window.LumoraUI={showModal,closeModal,closeAll,toast};
})();