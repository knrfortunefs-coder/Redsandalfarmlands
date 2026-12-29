/* ============================================================
   Red Sandal Farm Lands - analytics settings (used by ALL pages)
   Paste your IDs between the quotes. Leave empty = tracking is OFF
   and nothing from Google / Meta is loaded.
   ============================================================ */
var SITE_CONFIG = {
  gaId: '',          /* Google Analytics 4 ID, e.g. 'G-XXXXXXXXXX' */
  metaPixelId: ''    /* Meta (Facebook / Instagram ads) Pixel ID, e.g. '1234567890123456' */
};
(function(){
  if (SITE_CONFIG.gaId) {
    var g = document.createElement('script'); g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(SITE_CONFIG.gaId);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', SITE_CONFIG.gaId);
  }
  if (SITE_CONFIG.metaPixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', SITE_CONFIG.metaPixelId); fbq('track', 'PageView');
  }
  window.track = function(name, params){ try{ if(window.gtag) gtag('event', name, params || {}); if(window.fbq) fbq('trackCustom', name, params || {}); }catch(e){} };
  window.trackLead = function(form){ try{ if(window.gtag) gtag('event', 'generate_lead', {form_name: form}); if(window.fbq) fbq('track', 'Lead', {content_name: form}); }catch(e){} };
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if(!a) return;
    var h = a.getAttribute('href') || '';
    if(h.indexOf('tel:') === 0) window.track('call_click');
    else if(h.indexOf('whatsapp.com/channel') > -1) window.track('whatsapp_channel_click');
    else if(h.indexOf('wa.me') > -1) window.track('whatsapp_click');
    else if(h.indexOf('youtube.com') > -1) window.track('youtube_click');
    else if(h.indexOf('article-') > -1) window.track('article_click');
  });
})();
