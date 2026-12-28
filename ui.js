// Shared navigation uses only local assets. Theme persistence is optional.
(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem('edk-theme') === 'light') root.dataset.theme = 'light';
  } catch { /* Storage can be disabled when opening downloaded files. */ }

  const repo = 'https://github.com/nileshgaikwad6801o-ship-it/EmbeddedDevKit';
  const icons = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon: '<path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z"/>',
    git: '<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.15c-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0C17.1 5.19 18.07 5.5 18.07 5.5c.63 1.6.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.79 1.06.79 2.14v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .8Z"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M6 18 18 6M6 6h12v12"/>'
  };
  const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[name] + '</svg>';
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site');
    const page = document.body.dataset.page;
    const current = key => key === page ? ' aria-current="page"' : '';
    const tools = [
      ['ESP32', 'ESP32 GPIO Explorer'], ['Resistor','Resistor Calculator'], ['SensorCheck','Sensor Check']
    ];
    const dropdown = page === 'home' ? '' : '<details class="drop"><summary>Tools ' + icon('down') +
      '</summary><div>' + tools.map(([path, label]) => '<a href="' + path + '.html"' + current(path) + '>' + label + '</a>').join('') + '</div></details>';
    header.innerHTML = `
      <div class="wrap bar">
        <a class="brand" href="index.html"><img width="34" height="34" src="assets/mark.svg" alt="">EmbeddedDevKit</a>
        <nav id="nav" aria-label="Main">
          <a href="index.html"${current('home')}>Overview</a>
          ${dropdown || '<a href="#tools">Tools</a>'}
          <a href="Examples.html"${current('Examples')}>Examples</a>
          <a href="${page === 'home' ? '' : 'index.html'}#guide">Guide</a>
        </nav>
        <div class="actions">
          <button class="icon" id="theme" type="button"></button>
          <a class="btn github" href="${repo}" aria-label="GitHub repository">${icon('git')}<span>GitHub</span>${icon('arrow')}</a>
          <button type="button" class="icon" id="menu" aria-label="Navigation" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
        </div>
      </div>`;
    const theme = header.querySelector('#theme');
    const refresh = () => {
      const light = root.dataset.theme === 'light';
      theme.innerHTML = icon(light ? 'moon' : 'sun');
      theme.title = light ? 'Switch to dark mode' : 'Switch to light mode';
      theme.setAttribute('aria-label', theme.title);
    };
    refresh();
    theme.onclick = () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('edk-theme', root.dataset.theme); } catch {}
      refresh();
    };
    const menu = header.querySelector('#menu');
    const nav = header.querySelector('nav');
    const drop = nav.querySelector('.drop');
    function toggle(open) {
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open',open);
      if (drop) drop.open = false;
    }
    menu.onclick = () => toggle(!nav.classList.contains('open'));
    document.addEventListener('click', e => {
      if (!header.contains(e.target) || e.target.closest('a')) toggle(false);
      if (drop && !drop.contains(e.target)) drop.open = false;
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (drop?.open) { drop.open = false; drop.querySelector('summary').focus(); }
      else if (nav.classList.contains('open')) { toggle(false); menu.focus(); }
    });
    document.querySelector('.site-footer').innerHTML = `<div class="wrap foot">
      <span>Built by <a href="https://github.com/nileshgaikwad6801o-ship-it">Nilesh Gaikwad</a></span>
      <div><a href="${repo}/blob/main/LICENSE">MIT license</a><a href="${repo}/releases/latest">Releases</a><a href="${repo}/issues">Report an issue ${icon('arrow')}</a></div>
    </div>`;
  });
})();
