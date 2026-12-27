(function(){
 // The homepage reads this and opens at the programs section.
 document.addEventListener('click',function(e){if(e.target.closest('[data-programs]'))try{sessionStorage.setItem('pgm-go','1')}catch(x){}});
 var ov=document.getElementById('ov'),box=document.getElementById('box'),f=document.getElementById('cf'),err=document.getElementById('err'),last;
 // On this computer nothing is sent, so testing never reaches the real Kit list.
 var preview=['localhost','127.0.0.1',''].indexOf(location.hostname)>-1;
 function close(){ov.classList.remove('on');document.body.style.overflow='';if(last)last.focus();}
 document.addEventListener('click',function(e){
  var b=e.target.closest('[data-call]');
  if(b){last=b;box.classList.remove('done');f.program.value=b.dataset.form||'';ov.classList.add('on');document.body.style.overflow='hidden';f.ime.focus();return;}
  if(e.target.closest('[data-close]')||e.target===ov)close();
 });
 document.addEventListener('keydown',function(e){
  if(!ov.classList.contains('on'))return;
  if(e.key==='Escape')return close();
  if(e.key!=='Tab')return;
  var a=[].filter.call(box.querySelectorAll('button,input,select,a'),function(x){return x.offsetParent}),i=a[0],z=a[a.length-1];
  if(e.shiftKey&&document.activeElement===i){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();i.focus();}
 });
 f.addEventListener('submit',function(e){
  e.preventDefault();var bad=null;
  [].forEach.call(f.querySelectorAll('[required]'),function(i){var m=!i.value.trim()||!i.checkValidity();i.classList.toggle('miss',m);if(m&&!bad)bad=i;});
  if(bad){err.textContent=bad.name==='email'&&bad.value?acuT('Provjeri email adresu.'):acuT('Ispuni sva polja.');bad.focus();return;}
  err.textContent='';
  var o=f.program.selectedOptions[0],v={};['ime','email','rodjenje','razred','skola','grad'].forEach(function(k){v[k]=f[k].value.trim()});
  if(preview){document.getElementById('okp').textContent=acuT('Ovo je samo pregled, pa ništa nije poslano. Na pravoj stranici upit bi stigao Abroad Club USA.');}
  else{
   var send=function(u,d){fetch(u,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(d).toString()}).catch(function(){});};
   send('https://app.kit.com/forms/10210293/subscriptions',{email_address:v.email,first_name:v.ime,'fields[godina_rodjenja]':v.rodjenje,'fields[razred]':v.razred,'fields[skola]':v.skola,'fields[grad]':v.grad,'fields[program]':'Call request: '+o.textContent});
   send('https://docs.google.com/forms/d/e/1FAIpQLSeWWMV1vpKyHwdaES-P_zikcJPgdWkKGGvuCdkIkgmQUVO69g/formResponse',{'entry.1813174887':v.ime,'entry.1387684478':v.email,'entry.552781885':v.rodjenje,'entry.1418928529':v.razred,'entry.1280180290':v.skola,'entry.1910487689':v.grad,'entry.1448049894':o.dataset.form});
  }
  box.classList.add('done');box.querySelector('.ok').focus();
 });
})();
