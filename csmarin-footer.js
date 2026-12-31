/**
 * CsmarinFooter v1.0.0
 * 共通フッター：リンク・スタイル・画像保護機能統合版
 */
class CsmarinFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.ensureFontLoaded();
    this.render();
    this.setupProtection();
  }

  ensureFontLoaded() {
    if (!document.querySelector('link[href*="LINE+Seed+JP"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=LINE+Seed+JP:wght@400;700&display=swap';
      document.head.appendChild(link);
    }
  }

  setupProtection() {
    // コンテキストメニューとドラッグの無効化
    this.shadowRoot.addEventListener('contextmenu', (e) => {
      if (e.target.tagName === 'IMG' || e.target.closest('.csmarin-left-area, .csmarin-brands-area')) {
        e.preventDefault();
      }
    });
    this.shadowRoot.addEventListener('dragstart', (e) => {
      if (e.target.tagName === 'IMG') e.preventDefault();
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          all: initial;
          display: block !important;
          font-family: "LINE Seed JP", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
        }
        *, *::before, *::after { box-sizing: border-box !important; }

        .csmarin-footer-container {
          width: 100% !important;
          background-color: #ffffff !important;
          border-top: 3px solid #0cc0df !important;
          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.06) !important;
          padding: 10px 20px !important;
        }

        .csmarin-footer-container img {
          -webkit-user-drag: none !important;
          user-drag: none !important;
          -webkit-touch-callout: none !important;
          -webkit-user-select: none !important;
          user-select: none !important;
          pointer-events: none !important;
        }

        .csmarin-footer-inner {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 20px !important;
          width: 100% !important;
          max-width: 1200px !important;
          min-height: 38px !important;
          margin: 0 auto !important;
        }

        .csmarin-left-area {
          display: flex !important;
          align-items: center !important;
          gap: 10px !important;
          flex-shrink: 0 !important;
        }

        .csmarin-catchcopy-link {
          display: inline-block !important;
          margin: 0 !important;
          color: #222222 !important;
          font-family: "LINE Seed JP", sans-serif !important;
          font-size: 30px !important;
          font-weight: 700 !important;
          line-height: 1.4 !important;
          letter-spacing: 0.05em !important;
          white-space: nowrap !important;
          text-decoration: none !important;
          transition: color 0.2s ease, transform 0.2s ease !important;
        }

        .csmarin-catchcopy-link:hover {
          color: #0cc0df !important;
          transform: translateY(-1px) !important;
        }

        .csmarin-group-logo {
          display: block !important;
          width: auto !important;
          height: 37px !important;
          max-width: 150px !important;
          object-fit: contain !important;
        }

        .csmarin-brands-area {
          display: flex !important;
          align-items: center !important;
          gap: 14px !important;
          flex-shrink: 0 !important;
        }

        .csmarin-divider {
          width: 1px !important;
          height: 18px !important;
          background-color: #d8d8d8 !important;
          flex-shrink: 0 !important;
        }

        .csmarin-brand-link {
          display: flex !important;
          align-items: center !important;
          text-decoration: none !important;
          transition: opacity 0.2s ease, transform 0.2s ease !important;
        }

        .csmarin-brand-link:hover {
          opacity: 0.8 !important;
          transform: translateY(-1px) !important;
        }

        .csmarin-hub-logo img {
          display: block !important;
          width: auto !important;
          height: 50px !important;
          max-width: 200px !important;
          object-fit: contain !important;
        }

        .csmarin-marin-logo img {
          display: block !important;
          width: auto !important;
          height: 26px !important;
          max-width: 180px !important;
          object-fit: contain !important;
        }

        @media (max-width: 820px) {
          .csmarin-footer-container { padding: 12px 14px !important; }
          .csmarin-footer-inner { flex-direction: column !important; justify-content: center !important; text-align: center !important; gap: 10px !important; }
          .csmarin-left-area { flex-wrap: wrap !important; justify-content: center !important; gap: 8px !important; }
          .csmarin-catchcopy-link { font-size: 16px !important; }
          .csmarin-group-logo { height: 22px !important; }
          .csmarin-brands-area { flex-wrap: wrap !important; justify-content: center !important; gap: 10px !important; }
          .csmarin-hub-logo img { height: 28px !important; }
          .csmarin-marin-logo img { height: 22px !important; }
        }
      </style>

      <footer class="csmarin-footer-container">
        <div class="csmarin-footer-inner">
          <div class="csmarin-left-area">
            <a href="https://csmarin.com/tobe2027/" class="csmarin-catchcopy-link" target="_blank" rel="noopener noreferrer">翔べ。羽ばたけ。</a>
            <img src="https://res.cloudinary.com/oq5ci33v/image/upload/v1789558706/CSMGROUP%E3%83%AD%E3%82%B3%E3%82%99.png" alt="CSMGROUP" class="csmarin-group-logo" draggable="false">
          </div>

          <div class="csmarin-brands-area">
            <a href="https://hub.csmarin.com/" class="csmarin-brand-link csmarin-hub-logo" target="_blank" rel="noopener noreferrer">
              <img src="https://res.cloudinary.com/oq5ci33v/image/upload/v1792673835/CSM-Hub%E3%83%AD%E3%82%B3%E3%82%99.png" alt="CSM-Hub" draggable="false">
            </a>
            <span class="csmarin-divider" aria-hidden="true"></span>
            <a href="https://csmarin.com" class="csmarin-brand-link csmarin-marin-logo" target="_blank" rel="noopener noreferrer">
              <img src="https://res.cloudinary.com/oq5ci33v/image/upload/v1789803772/CS%E7%9C%9E%E5%87%9B%E6%96%B0%E3%83%AD%E3%82%B3%E3%82%99%E5%92%8C%E6%96%87%E9%9D%92%E8%B5%A4%E9%80%8F%E9%81%8E.png" alt="CREATIVESTUDIO眞凛" draggable="false">
            </a>
          </div>
        </div>
      </footer>
    `;
  }
}

if (!customElements.get('csmarin-footer')) {
  customElements.define('csmarin-footer', CsmarinFooter);
}
