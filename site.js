/* NPD Building Solutions: shared script for every page.
   The top bar (solid on scroll, hides on the way down) and the menu panel
   (focus kept inside, Escape or the dimmed page closes it), then the email
   address written in by script so scrapers miss it. */
(function() {
  var nav = document.getElementById('main-nav');
  var btn = document.getElementById('xbar-menu-btn');
  var menu = document.getElementById('xmenu');
  if (!nav) return;

  if (btn && menu) {
    var panel = document.getElementById('xmenu-panel');
    var closeBtn = menu.querySelector('.xmenu-close');
    var isOpen = false;

    function setOpen(open, refocus) {
      if (open === isOpen) return;
      isOpen = open;
      if (open) {
        // Keep the page from shifting where the scrollbar takes up room
        var sbw = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.paddingRight = sbw ? sbw + 'px' : '';
        nav.style.paddingRight = sbw ? sbw + 'px' : '';
      } else {
        document.body.style.paddingRight = '';
        nav.style.paddingRight = '';
      }
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('xbar-lock', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        panel.scrollTop = 0;
        setTimeout(function() { closeBtn.focus({ preventScroll: true }); }, 60);
      } else if (refocus) {
        btn.focus({ preventScroll: true });
      }
    }

    btn.addEventListener('click', function() { setOpen(true); });
    closeBtn.addEventListener('click', function() { setOpen(false, true); });
    menu.querySelector('.xmenu-scrim').addEventListener('click', function() { setOpen(false, true); });
    panel.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() { if (a.target !== '_blank') setOpen(false); });
    });
    document.addEventListener('keydown', function(e) {
      if (!isOpen) return;
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false, true); return; }
      if (e.key !== 'Tab') return;
      // Keep keyboard focus inside the panel while it is open
      var items = Array.prototype.filter.call(panel.querySelectorAll('a[href], button'), function(el) { return el.offsetParent !== null; });
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    });
  }

  var last = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-solid', y > 40);
    nav.classList.toggle('is-hidden', y > last && y > 80);
    last = y;
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  // A keyboard user tabbing into the bar should always see it
  nav.addEventListener('focusin', function() { nav.classList.remove('is-hidden'); });
})();

document.querySelectorAll('.email-protect').forEach(function(el){el.innerHTML='npdbuildingsolutions@outlook.com';});
