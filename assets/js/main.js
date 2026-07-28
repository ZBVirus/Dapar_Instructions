(function () {
  'use strict';

  var langs = [
    { code: 'he', name: 'עברית', rtl: true },
    { code: 'en', name: 'English', rtl: false },
    { code: 'ar', name: 'العربية', rtl: true },
    { code: 'ru', name: 'Русский', rtl: false },
    { code: 'fr', name: 'Français', rtl: false },
    { code: 'es', name: 'Español', rtl: false },
    { code: 'am', name: 'አማርኛ', rtl: false }
  ];

  var currentIndex = 0;
  var pdfBase = 'pdfs/';

  var tabs = document.querySelectorAll('.lang-tab');
  var pdfObject = document.getElementById('pdfObject');
  var pdfFrame = document.getElementById('pdfFrame');
  var pdfError = document.getElementById('pdfError');
  var pdfViewer = document.getElementById('pdfViewer');
  var currentLangLabel = document.getElementById('currentLangLabel');
  var pageBadge = document.getElementById('pageBadge');
  var downloadBtn = document.getElementById('downloadBtn');
  var copyLinkBtn = document.getElementById('copyLinkBtn');
  var searchInput = document.getElementById('searchInput');
  var themeToggle = document.getElementById('themeToggle');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function switchLang(index) {
    currentIndex = index;
    var lang = langs[index];
    var pdfPath = pdfBase + lang.code + '/dapar.pdf';
    var pdfViewPath = pdfPath + '#view=FitH&toolbar=0&navpanes=0&scrollbar=0';

    tabs.forEach(function (tab, i) {
      tab.classList.toggle('active', i === index);
      tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });

    currentLangLabel.textContent = lang.name;
    pageBadge.textContent = (index + 1) + ' / ' + langs.length;

    pdfError.style.display = 'none';
    pdfViewer.style.display = '';
    pdfObject.data = pdfViewPath;
    pdfFrame.src = pdfViewPath;

    downloadBtn.href = pdfPath;
    downloadBtn.download = 'dapar-' + lang.code + '.pdf';

    var url = new URL(window.location);
    url.hash = lang.code;
    window.history.replaceState(null, '', url);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      if (i !== currentIndex) switchLang(i);
    });
  });

  pdfObject.addEventListener('error', function () {
    pdfError.style.display = 'flex';
    pdfViewer.style.display = 'none';
  });

  copyLinkBtn.addEventListener('click', function () {
    var lang = langs[currentIndex];
    var link = new URL('pdfs/' + lang.code + '/dapar.pdf', window.location.href).href;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(function () {
        showToast('Link copied!');
      }).catch(function () {
        fallbackCopy(link);
      });
    } else {
      fallbackCopy(link);
    }
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast('Link copied!'); }
    catch (_) { showToast('Failed to copy'); }
    document.body.removeChild(ta);
  }

  function showToast(msg) {
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2000);
  }

  searchInput.addEventListener('input', function () {
    var query = searchInput.value.toLowerCase().trim();

    tabs.forEach(function (tab, i) {
      var name = (tab.getAttribute('data-name') || '').toLowerCase();
      var code = (tab.getAttribute('data-lang') || '').toLowerCase();
      var match = !query || name.includes(query) || code.includes(query);
      tab.classList.toggle('hidden', !match);
    });
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dapar-theme', theme);
  }

  var savedTheme = localStorage.getItem('dapar-theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      if (!localStorage.getItem('dapar-theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  themeToggle.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  var hash = window.location.hash.replace('#', '');
  if (hash) {
    var found = -1;
    for (var i = 0; i < langs.length; i++) {
      if (langs[i].code === hash) { found = i; break; }
    }
    if (found >= 0) currentIndex = -1;
  }

  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft')  { e.preventDefault(); switchLang((currentIndex - 1 + langs.length) % langs.length); }
    if (e.key === 'ArrowRight') { e.preventDefault(); switchLang((currentIndex + 1) % langs.length); }
  });

  switchLang(currentIndex);
})();
