document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('checkoutForm');if(!form)return;
 form.addEventListener('submit',async e=>{
  e.preventDefault();const err=document.getElementById('checkoutError'),btn=document.getElementById('submitOrder');err.textContent='';
  const data=Object.fromEntries(new FormData(form).entries());
  if(!/^\+?[0-9\s()-]{9,20}$/.test(data.phone)){err.textContent='Telefon raqamini to‘g‘ri kiriting.';return;}
  const items=LumoraCart.get();if(!items.length){err.textContent='Savatcha bo‘sh.';return;}
  btn.disabled=true;btn.textContent='Yuborilmoqda…';
  try{
   const response=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,items})});
   const result=await response.json();if(!response.ok||!result.success)throw new Error(result.error||'Buyurtmani yuborib bo‘lmadi.');
   LumoraCart.clear();form.reset();LumoraUI.closeAll();document.getElementById('successMessage').textContent=`Buyurtma raqamingiz: ${result.orderId}. Buyurtmangiz qabul qilindi.`;LumoraUI.showModal('#successModal');
  }catch(error){err.textContent=error.message==='Failed to fetch'?'Server bilan bog‘lanib bo‘lmadi. Vercel sozlamalarini tekshiring.':error.message;}
  finally{btn.disabled=false;btn.textContent='Buyurtmani yuborish ↗';}
 });
});