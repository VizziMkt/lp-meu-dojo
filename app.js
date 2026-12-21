(() => {
  const config = window.MEU_DOJO_CONFIG || {};
  window.dataLayer = window.dataLayer || [];
  const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];

  function withAttribution(href) {
    const target = new URL(href, window.location.href);
    if (target.hostname !== 'appmeudojo.com.br' || target.pathname !== '/comecar') return target.toString();
    const source = new URLSearchParams(window.location.search);
    attributionKeys.forEach(key => {
      if (source.has(key)) target.searchParams.set(key, source.get(key));
    });
    return target.toString();
  }

  function propagateAttribution(root = document) {
    root.querySelectorAll('[data-trial-cta]').forEach(link => {
      link.href = withAttribution(link.href);
    });
  }

  if (config.videoEmbedUrl) {
    const container = document.querySelector('#video-container');
    const frame = document.createElement('iframe');
    frame.src = config.videoEmbedUrl;
    frame.title = 'Conheça o MEU DOJO com Diego';
    frame.allowFullscreen = true;
    frame.style.cssText = 'width:100%;height:100%;border:0';
    container.replaceChildren(frame);
  }

  propagateAttribution();
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-trial-cta]');
    if (!link) return;
    link.href = withAttribution(link.href);
    window.dataLayer.push({ event: 'trial_cta_click', cta_text: link.textContent.trim() });
  });
  new MutationObserver(() => propagateAttribution()).observe(document.documentElement, { childList: true, subtree: true });
})();
