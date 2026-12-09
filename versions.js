// Versions of the landing page while it is being defined: a small button on every page to move between them.
// A new version: index.html is copied to indexv<number>.html and gets its line here. Removed before production.
(() => {
  const VERSIONS = [
    { file: 'index.html', name: 'Latest', about: 'privacy: what the AI gets for recipes' },
    { file: 'indexv14.html', name: 'v14', about: 'privacy: app openings per day' },
    { file: 'indexv13.html', name: 'v13', about: 'link to the prototype in the language menu' },
    { file: 'indexv12.html', name: 'v12', about: 'Welcome logo, dark colours' },
    { file: 'indexv11.html', name: 'v11', about: 'logo of the app Welcome' },
    { file: 'indexv10.html', name: 'v10', about: 'one story: broccoli to dinner to shopping' },
    { file: 'indexv9.html', name: 'v9', about: 'correct screenshots' },
    { file: 'indexv8.html', name: 'v8', about: 'full journey, recipes on the phone' },
    { file: 'indexv7.html', name: 'v7', about: 'full journey' },
    { file: 'indexv6.html', name: 'v6', about: 'feedback round' },
    { file: 'indexv5.html', name: 'v5', about: 'new phones, two people' },
    { file: 'indexv4.html', name: 'v4', about: 'real screens' },
    { file: 'indexv3.html', name: 'v3', about: 'animated' },
    { file: 'indexv2.html', name: 'v2', about: 'proposal' },
    { file: 'indexv1.html', name: 'v1', about: 'first site' },
  ];
  const old = location.pathname.match(/indexv\d+/);
  const current = VERSIONS.find(v => old && v.file === old[0] + '.html') ?? VERSIONS[0];

  // In a shadow root: the styles of the pages do not touch the button, nor the opposite.
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>
      details { position: fixed; z-index: 2147483647; right: 12px; bottom: 12px; font: 600 13px/1.3 system-ui, -apple-system, Roboto, sans-serif; color: #E6EEED; }
      summary { width: max-content; margin-left: auto; padding: 8px 14px; border-radius: 999px; background: #0E7C7C; color: #fff; cursor: pointer; list-style: none; box-shadow: 0 2px 10px rgb(0 0 0 / 40%); }
      summary::-webkit-details-marker { display: none; }
      nav { position: absolute; right: 0; bottom: calc(100% + 8px); width: max-content; padding: 6px; border-radius: 14px; background: #18221F; border: 1px solid #2B3936; box-shadow: 0 6px 24px rgb(0 0 0 / 50%); }
      a { display: block; padding: 10px 12px; border-radius: 9px; color: inherit; text-decoration: none; }
      a span { font-weight: 400; color: #9AABA9; }
      a:hover, a[aria-current] { background: #123A39; }
      summary:focus-visible, a:focus-visible { outline: 2px solid #2BCFCE; outline-offset: 2px; }
      @media print { details { display: none; } }
    </style>
    <details>
      <summary aria-label="Version of the page: ${current.name}">${current.name}</summary>
      <nav aria-label="Versions of the page">
        ${VERSIONS.map(v => `<a href="${v.file}"${v === current ? ' aria-current="page"' : ''}>${v.name} <span>· ${v.about}</span></a>`).join('')}
      </nav>
    </details>`;
  const menu = root.querySelector('details');
  document.addEventListener('click', event => { if (!event.composedPath().includes(host)) menu.open = false; });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') menu.open = false; });

  // Version 2 replaces the whole page when it opens: the button is put back.
  const show = () => { if (!host.isConnected) document.documentElement?.append(host); };
  show();
  new MutationObserver(show).observe(document, { childList: true });
})();
