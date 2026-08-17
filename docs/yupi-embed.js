/**
 * yupi-embed — drop a playable yupi.io game into any page.
 *
 * The games are served from https://yupi.io/embed/<slug>, a page that carries
 * `Content-Security-Policy: frame-ancestors *` so it can legally be framed from
 * another origin. This helper is a thin wrapper: it builds the iframe with sane
 * defaults, keeps the aspect ratio while the container resizes, and (optionally)
 * waits until the frame scrolls into view before loading anything.
 *
 * No dependencies, no build step, no tracking.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.YupiEmbed = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var BASE = 'https://yupi.io/embed/';

  function applyRatio(el, ratio) {
    // aspect-ratio is widely supported; the padding trick is the fallback for
    // older engines, where the iframe is absolutely positioned inside a spacer.
    if (CSS && CSS.supports && CSS.supports('aspect-ratio', '16/9')) {
      el.style.aspectRatio = ratio.replace(':', '/');
      return;
    }
    var parts = ratio.split(/[:/]/);
    var pct = (parseFloat(parts[1]) / parseFloat(parts[0])) * 100;
    el.style.position = 'relative';
    el.style.paddingTop = pct + '%';
    el.style.height = '0';
  }

  function build(slug, opts) {
    var frame = document.createElement('iframe');
    frame.src = BASE + encodeURIComponent(slug);
    frame.title = opts.title || ('yupi.io game: ' + slug);
    frame.loading = opts.lazy === false ? 'eager' : 'lazy';
    frame.allow = 'autoplay; fullscreen; gamepad';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.style.cssText = 'width:100%;height:100%;border:0;display:block;'
      + (frame.style.position === '' ? 'position:absolute;inset:0;' : '');
    return frame;
  }

  /**
   * Mount a game.
   *
   * @param {Element|string} target   element or CSS selector
   * @param {string}         slug     game slug, e.g. "football-bros"
   * @param {Object}         [opts]   {ratio:"16:9", title:string, lazy:boolean}
   * @returns {HTMLIFrameElement}
   */
  function mount(target, slug, opts) {
    opts = opts || {};
    var host = typeof target === 'string' ? document.querySelector(target) : target;
    if (!host) throw new Error('yupi-embed: target not found');
    if (!slug) throw new Error('yupi-embed: slug is required');

    host.innerHTML = '';
    applyRatio(host, opts.ratio || '16:9');
    var frame = build(slug, opts);
    frame.style.position = 'absolute';
    frame.style.inset = '0';
    host.appendChild(frame);
    return frame;
  }

  /**
   * Mount every [data-yupi-game] element on the page.
   *
   *   <div data-yupi-game="football-bros" data-ratio="16:9"></div>
   */
  function auto(scope) {
    var nodes = (scope || document).querySelectorAll('[data-yupi-game]');
    return Array.prototype.map.call(nodes, function (el) {
      return mount(el, el.getAttribute('data-yupi-game'), {
        ratio: el.getAttribute('data-ratio') || '16:9',
        title: el.getAttribute('data-title') || undefined
      });
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { auto(); });
    else auto();
  }

  return { mount: mount, auto: auto, BASE: BASE };
}));
