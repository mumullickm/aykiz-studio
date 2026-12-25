(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  var n = navigator;
  if (n.globalPrivacyControl === true || n.doNotTrack === '1' || window.doNotTrack === '1') {
    window['ga-disable-G-3RFHL0Q74F'] = true;
    return;
  }
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-3RFHL0Q74F';
  document.head.appendChild(s);
  window.gtag('js', new Date());
  window.gtag('config', 'G-3RFHL0Q74F');
})();
