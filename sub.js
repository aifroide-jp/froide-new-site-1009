/* 下層ページ共通：FAQの開閉、お知らせの絞り込み、フォームの選択と文字数 */
(()=>{
 document.querySelectorAll('[data-faq]').forEach(b=>b.addEventListener('click',()=>{
  const open=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',String(open));
  document.getElementById(b.getAttribute('aria-controls')).hidden=!open;
 }));
 const press=(group,button)=>group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const filters=document.querySelector('[data-filters]');
 if(filters){
  const rows=[...document.querySelectorAll('[data-list] [data-cat]')],count=document.querySelector('[data-count]'),empty=document.querySelector('[data-empty]');
  filters.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;press(filters,b);
   let n=0;rows.forEach(r=>{const show=b.dataset.filter==='all'||r.dataset.cat===b.dataset.filter;r.hidden=!show;if(show)n++});
   count.textContent=`${n} 件`;empty.hidden=n>0;
  });
 }
 const purpose=document.querySelector('[data-purpose]');
 if(purpose)purpose.addEventListener('click',e=>{const b=e.target.closest('button');if(b)press(purpose,b)});
 const message=document.querySelector('[data-message]'),counter=document.querySelector('[data-counter]');
 if(message)message.addEventListener('input',()=>{counter.textContent=`${message.value.length} / 2000`});
 /* カンプのため送信しない */
 const form=document.querySelector('[data-form]');if(form)form.addEventListener('submit',e=>e.preventDefault());
})();
