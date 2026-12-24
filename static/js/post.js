// Loaded by blog posts only.
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Posts use muted, looping videos in place of GIFs. Under reduced motion,
  // stop them on the poster frame and hand over controls (except in a gallery,
  // where a click opens the lightbox instead).
  if (reduced) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) {
      v.autoplay = false;
      v.pause();
      if (!v.closest('.gallery')) v.controls = true;
    });
  }

  // Gallery lightbox. Each `.gallery a` links to its full image, so without JS
  // the link simply opens it. The dialog is built on the first click.
  var box, image, video, caption, count;
  var items = [];
  var index = 0;

  function el(tag, cls, parent) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    parent.appendChild(node);
    return node;
  }

  function button(text, label, onClick, parent) {
    var b = el('button', 'lightbox-button', parent);
    b.type = 'button';
    b.textContent = text;
    b.setAttribute('aria-label', label);
    b.addEventListener('click', onClick);
  }

  function step(by) {
    return function () { show(index + by); };
  }

  function build() {
    box = el('dialog', 'lightbox', document.body);
    box.setAttribute('aria-label', 'Image viewer');
    image = el('img', '', box);
    // A gallery item that links to an .mp4 plays here instead.
    video = el('video', '', box);
    video.loop = video.muted = video.playsInline = video.controls = true;

    var bar = el('div', 'lightbox-bar', box);
    caption = el('p', 'lightbox-caption', bar);
    count = el('span', 'lightbox-count', bar);
    button('← Previous', 'Previous image', step(-1), bar);
    button('Next →', 'Next image', step(1), bar);
    button('Close', 'Close image viewer', function () { box.close(); }, bar);

    box.addEventListener('close', function () { video.pause(); });
    // A click on the backdrop lands on the dialog element itself.
    box.addEventListener('click', function (e) {
      if (e.target === box) box.close();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }

  function show(i) {
    index = (i + items.length) % items.length;
    var link = items[index];
    var thumb = link.querySelector('img, video');
    var label = thumb.getAttribute('alt') || thumb.getAttribute('aria-label') || '';
    var isVideo = /\.mp4$/i.test(link.pathname);

    image.hidden = isVideo;
    video.hidden = !isVideo;
    if (isVideo) {
      video.src = link.href;
      video.poster = thumb.poster || '';
      video.setAttribute('aria-label', label);
      if (!reduced) video.play().catch(function () {});
    } else {
      video.pause();
      image.src = link.href;
      image.alt = label;
    }
    caption.textContent = label;
    count.textContent = (index + 1) + ' / ' + items.length;
  }

  document.querySelectorAll('.gallery').forEach(function (gallery) {
    var links = Array.from(gallery.querySelectorAll('a'));
    links.forEach(function (link, i) {
      link.addEventListener('click', function (e) {
        // Leave modified clicks (new tab, etc.) to the browser.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (!box) build();
        items = links;
        show(i);
        box.showModal();
      });
    });
  });
})();
