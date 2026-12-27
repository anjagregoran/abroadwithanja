/* Departure board above the programs: destinations and the month each program starts. */
(function(){
 var box=document.querySelector('.dep-b');if(!box)return;
 var D=[['WILMINGTON',6],['SAN DIEGO',7],['SAN FRANCISCO',7],['NEW YORK',6],['MINNESOTA',7],['LOS ANGELES',6],['PHILADELPHIA',7],['OKLAHOMA',7]];
 var M={hr:{6:'LIPANJ',7:'SRPANJ'},en:{6:'JUNE',7:'JULY'}},A='ABCDEFGHIKLMNOPRSTUVZ',at=0,run=null,seen=false;
 var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function line(){var d=D[at],m=M[document.documentElement.lang==='en'?'en':'hr'][d[1]];return d[0].padEnd(13)+m.padEnd(6)}
 for(var i=0;i<19;i++){var c=document.createElement('i');if(i===13)c.className='gap';box.appendChild(c)}
 var T=[].slice.call(box.children);
 function put(){clearInterval(run);var w=line();T.forEach(function(x,i){x.textContent=w[i].trim()})}
 function flip(){clearInterval(run);var w=line(),n=0;if(still)return put();
  run=setInterval(function(){n++;T.forEach(function(x,i){var end=3+(i>>1);if(n>end)return;x.textContent=n===end?w[i].trim():A[Math.random()*A.length|0];x.classList.remove('t');void x.offsetWidth;x.classList.add('t')});if(n>12)clearInterval(run)},75)}
 put();
 new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(box);
 setInterval(function(){if(!seen||document.hidden||still||box.matches(':hover'))return;at=(at+1)%D.length;flip()},4500);
 new MutationObserver(flip).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
