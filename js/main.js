(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){
    t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});
  }
  function openTarget(id){var d=document.getElementById(id);if(d&&d.tagName==='DETAILS')d.open=true;}
  document.querySelectorAll('[data-open]').forEach(function(a){a.addEventListener('click',function(){openTarget(a.getAttribute('data-open'));});});
  if(location.hash==='#datenschutz')openTarget('datenschutz');
})();
