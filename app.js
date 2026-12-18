(() => {
  const config = window.MEU_DOJO_CONFIG || {};
  window.dataLayer = window.dataLayer || [];
  if (config.videoEmbedUrl) {
    const container = document.querySelector('#video-container');
    const frame = document.createElement('iframe');
    frame.src = config.videoEmbedUrl;
    frame.title = 'Conheça o MEU DOJO com Diego';
    frame.allowFullscreen = true;
    frame.style.cssText = 'width:100%;height:100%;border:0';
    container.replaceChildren(frame);
  }
  document.querySelectorAll('[data-trial-cta]').forEach(link => {
    const target = new URL(link.href);
    const source = new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid'].forEach(key => {
      if (source.has(key)) target.searchParams.set(key, source.get(key));
    });
    link.href = target.toString();
    link.addEventListener('click', () => {
      window.dataLayer.push({event:'trial_cta_click',cta_text:link.textContent.trim()});
    });
  });
})();
