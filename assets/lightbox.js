document.addEventListener('click',function(e){
  var t=e.target;
  if(t.matches&&t.matches('.thumb img.fig')){
    e.preventDefault();
    var o=document.createElement('div');o.className='lb';
    var i=document.createElement('img');i.src=t.src;i.alt=t.alt;
    o.appendChild(i);o.onclick=function(){o.remove()};
    document.body.appendChild(o);
  }
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){var o=document.querySelector('.lb');if(o)o.remove();}
});
