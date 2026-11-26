/* ============================================================
   no-save.js —— 全站图片防保存
   ------------------------------------------------------------
   作用：
     1. 右键图片 → 不弹出"图片另存为 / 复制图片"菜单
     2. 拖拽图片 → 不能拖到桌面或别的窗口
     3. 手机长按图片 → 不弹系统保存菜单（iOS / Android）
   只管图片类元素（img / canvas / video / picture / svg / object
   / embed / input[type=image]，以及背景图是图片的容器）。
   不影响：输入框右键、文字选择、页面点击、滚动、动画、链接跳转。
   说明：网页无法阻止截图、录屏，也无法阻止直接打开图片地址后保存。
   ============================================================ */
(function () {
  'use strict';

  var MEDIA_SELECTOR = 'img,canvas,video,picture,svg,object,embed,input[type="image"]';
  var TEXT_SELECTOR = 'input,textarea,select,[contenteditable],[contenteditable="true"]';
  var MAX_ANCESTORS = 5;

  function isElement(node) {
    return !!node && node.nodeType === 1;
  }

  function matches(el, selector) {
    return isElement(el) && typeof el.matches === 'function' && el.matches(selector);
  }

  /* 目标本身是图片类元素，或它往上 5 层祖先里挂着图片背景 */
  function isImageLike(el) {
    var node = el;
    var depth = 0;
    while (isElement(node) && depth <= MAX_ANCESTORS) {
      if (matches(node, MEDIA_SELECTOR)) return true;
      /* body / html 的背景图铺满整页，不据此拦截，避免全页右键失效 */
      if (node !== document.body && node !== document.documentElement) {
        var bg = '';
        try {
          bg = window.getComputedStyle(node).backgroundImage || '';
        } catch (e) {
          bg = '';
        }
        if (bg.indexOf('url(') !== -1) return true;
      }
      node = node.parentElement;
      depth++;
    }
    return false;
  }

  /* 输入框、可编辑区域里要保留右键，方便复制粘贴文字 */
  function isTextField(el) {
    if (!isElement(el)) return false;
    if (matches(el, TEXT_SELECTOR)) return true;
    return typeof el.closest === 'function' && !!el.closest(TEXT_SELECTOR);
  }

  function onContextMenu(e) {
    var target = e.target;
    if (isTextField(target)) return;
    if (isImageLike(target)) {
      e.preventDefault();
    }
  }

  function onDragStart(e) {
    if (isImageLike(e.target)) {
      e.preventDefault();
    }
  }

  /* Firefox 要靠元素自身的 draggable=false 才彻底禁掉拖拽 */
  function onMouseDown(e) {
    var target = e.target;
    if (matches(target, 'img') && target.getAttribute('draggable') !== 'false') {
      target.setAttribute('draggable', 'false');
    }
  }

  /* iOS / Android 长按图片会走系统菜单，用 CSS 关掉长按呼出 */
  function injectStyle() {
    if (document.getElementById('no-save-style')) return;
    var css =
      'img,canvas,video,picture,object,embed,svg{' +
      '-webkit-touch-callout:none;' +
      '-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;' +
      '-webkit-user-drag:none;' +
      '}';
    var style = document.createElement('style');
    style.id = 'no-save-style';
    style.type = 'text/css';
    style.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(style);
  }

  injectStyle();

  if (document.addEventListener) {
    document.addEventListener('contextmenu', onContextMenu, true);
    document.addEventListener('dragstart', onDragStart, true);
    document.addEventListener('mousedown', onMouseDown, true);
  }

  /* 方便自检：控制台执行 __NO_SAVE_ACTIVE__ 应为 true */
  window.__NO_SAVE_ACTIVE__ = true;
})();
