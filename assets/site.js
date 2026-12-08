(function(){
  var t=document.querySelector('.menu-toggle'),n=document.getElementById('mainnav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
  // הודעת עוגיות: אין כרגע עוגיות מעקב באתר. שומרים רק את הסגירה בדפדפן.
  var c=document.getElementById('cookie');
  try{ if(c&&!localStorage.getItem('cookieNoticeSeen')){c.classList.add('show');} }catch(e){ if(c)c.classList.add('show'); }
  var cb=document.getElementById('cookie-ok');
  if(cb){cb.addEventListener('click',function(){c.classList.remove('show');try{localStorage.setItem('cookieNoticeSeen','1');}catch(e){}});}
  // TODO backend: טופס הפנייה עדיין לא נשלח לשרת. מציגים מצב הצלחה בלבד.
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var s=f.querySelector('.success'); if(s){s.classList.add('show'); s.focus();}
      f.querySelectorAll('input,select,textarea,button').forEach(function(el){el.disabled=true;});
    });
  });
})();
