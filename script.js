/* Simple Theme Customizer demo
   - Live updates preview
   - Persists settings to localStorage
*/

(() => {
  const defaults = {
    siteTitle: 'My Site',
    siteTagline: 'Just another site',
    primaryColor: '#0066cc',
    bgColor: '#ffffff',
    headerImage: '',
    showSidebar: 'yes',
    year: new Date().getFullYear()
  };

  // DOM refs
  const inputs = {
    siteTitle: document.getElementById('siteTitle'),
    siteTagline: document.getElementById('siteTagline'),
    primaryColor: document.getElementById('primaryColor'),
    bgColor: document.getElementById('bgColor'),
    headerImage: document.getElementById('headerImage'),
    showSidebar: document.getElementById('showSidebar'),
    resetBtn: document.getElementById('resetBtn'),
    exportBtn: document.getElementById('exportBtn')
  };

  const preview = {
    siteTitleEl: document.querySelector('.site-title'),
    siteTaglineEl: document.querySelector('.site-tagline'),
    headerImageEl: document.querySelector('.header-image'),
    sidebarEl: document.querySelector('.sidebar'),
    footerYear: document.getElementById('footerYear'),
    footerSiteTitle: document.getElementById('footerSiteTitle')
  };

  // Storage helpers
  const KEY = 'demo_theme_customizer_v1';
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return {...defaults};
      return {...defaults, ...JSON.parse(raw)};
    } catch (e) {
      console.warn('Failed to load settings', e);
      return {...defaults};
    }
  }
  function save(settings) {
    localStorage.setItem(KEY, JSON.stringify(settings));
  }
  function reset() {
    localStorage.removeItem(KEY);
    apply(defaults, true);
  }

  // apply settings to preview & controls
  function apply(settings, updateControls = false) {
    // theme CSS vars
    document.documentElement.style.setProperty('--primary', settings.primaryColor);
    document.documentElement.style.setProperty('--bg', settings.bgColor);

    // text
    preview.siteTitleEl.textContent = settings.siteTitle || '';
    preview.siteTaglineEl.textContent = settings.siteTagline || '';
    preview.footerSiteTitle.textContent = settings.siteTitle || '';

    // header image
    if (settings.headerImage) {
      preview.headerImageEl.src = settings.headerImage;
      preview.headerImageEl.style.display = 'block';
      preview.headerImageEl.alt = settings.siteTitle || 'Header image';
    } else {
      preview.headerImageEl.src = '';
      preview.headerImageEl.style.display = 'none';
    }

    // sidebar visibility
    preview.sidebarEl.style.display = settings.showSidebar === 'yes' ? '' : 'none';

    // footer year
    preview.footerYear.textContent = settings.year || new Date().getFullYear();

    // update form controls (if requested)
    if (updateControls) {
      inputs.siteTitle.value = settings.siteTitle;
      inputs.siteTagline.value = settings.siteTagline;
      inputs.primaryColor.value = settings.primaryColor;
      inputs.bgColor.value = settings.bgColor;
      inputs.headerImage.value = settings.headerImage;
      inputs.showSidebar.value = settings.showSidebar;
    }

    // persist
    save(settings);
  }

  // load initial
  let state = load();
  apply(state, true);

  // wire events
  inputs.siteTitle.addEventListener('input', e => {
    state.siteTitle = e.target.value;
    apply(state);
  });

  inputs.siteTagline.addEventListener('input', e => {
    state.siteTagline = e.target.value;
    apply(state);
  });

  inputs.primaryColor.addEventListener('input', e => {
    state.primaryColor = e.target.value;
    apply(state);
  });

  inputs.bgColor.addEventListener('input', e => {
    state.bgColor = e.target.value;
    apply(state);
  });

  inputs.headerImage.addEventListener('change', e => {
    state.headerImage = e.target.value.trim();
    apply(state);
  });

  inputs.showSidebar.addEventListener('change', e => {
    state.showSidebar = e.target.value;
    apply(state);
  });

  inputs.resetBtn.addEventListener('click', () => {
    if (!confirm('Reset customizer to defaults?')) return;
    reset();
    state = load();
  });

  inputs.exportBtn.addEventListener('click', () => {
    const data = JSON.stringify(state, null, 2);
    // download as file
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'theme-customizer-export.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1500);
  });
})();
