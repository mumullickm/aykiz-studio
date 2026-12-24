(function(){
  var s = document.currentScript;
  var keep = s.hasAttribute('data-keep') ? location.search + location.hash : '';
  location.replace(s.getAttribute('data-to') + keep);
})();
