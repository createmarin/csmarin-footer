class CsmarinFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.ensureFontLoaded();
    this.render();
  }

  ensureFontLoaded() {
    if (!document.querySelector('link[href*="LINE+Seed+JP"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=LINE+Seed+JP:wght@400;700&display=swap';
      document.head.appendChild(link);
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          all: initial;
          display: block !important;
          position: static !important;
          width: 100% !important;
          max-width: 100% !important;
          box-sizing: border-box !important;
          font-family: "LINE Seed JP", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
        }

        *, *::before, *::after {
          box-sizing: border-box !important;
        }

        .csmarin-footer-container {
          width: 100% !important;
          background-color: #ffffff !important;
          border-top: 3px solid #00bcd4 !important;
          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.06) !important;
          padding: 10px 20px !important;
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

        /* 左側：キャッチコピー ＋ CSMGROUPロゴ */
        .csmarin-left-area {
          display: flex !important;
          align-items: center !important;
          gap: 10px !important;
          flex-shrink: 0 !important;
        }

        .csmarin-catchcopy {
          margin: 0 !important;
          color: #222222 !important;
          font-family: "LINE Seed JP", sans-serif !important;
          font-size: 30px !important;
          font-weight: 700 !important;
          line-height: 1.4 !important;
          letter-spacing: 0.05em !important;
          white-space: nowrap !important;
        }

        .csmarin-group-logo {
          display: block !important;
          width: auto !important;
          height: 37px !important;
          max-width: 150px !important;
          object-fit: contain !important;
        }

        /* 右側：3つのブランドロゴ */
        .csmarin-brands-area {
          display: flex !important;
          align-items: center !important;
          gap: 14px !important;
          flex-shrink: 0 !important;
        }

        /* 区切り線（ | ） */
        .csmarin-divider {
          width: 1px !important;
          height: 18px !important;
          background-color: #d8d8d8 !important;
          flex-shrink: 0 !important;
        }

        /* 1. CSM三文字ロゴ */
        .csmarin-sanmoji-logo {
          display: flex !important;
          align-items: center !important;
        }

        .csmarin-sanmoji-logo img {
          display: block !important;
          width: auto !important;
          height: 22px !important;
          max-width: 130px !important;
          object-fit: contain !important;
        }

        /* 2. CSM-Hubロゴ（大きめ調整） */
        .csmarin-hub-logo {
          display: flex !important;
          align-items: center !important;
        }

        .csmarin-hub-logo img {
          display: block !important;
          width: auto !important;
          height: 50px !important;
          max-width: 200px !important;
          object-fit: contain !important;
        }

        /* 3. CREATIVESTUDIO眞凛ロゴ（csmarin.comへのリンク） */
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

        .csmarin-brand-link img {
          display: block !important;
          width: auto !important;
          height: 26px !important;
          max-width: 180px !important;
          object-fit: contain !important;
        }

        /* タブレット・スマホ幅 */
        @media (max-width: 820px) {
          .csmarin-footer-container {
            padding: 12px 14px !important;
          }

          .csmarin-footer-inner {
            flex-direction: column !important;
            justify-content: center !important;
            text-align: center !important;
            gap: 10px !important;
          }

          .csmarin-left-area {
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 8px !important;
          }

          .csmarin-catchcopy {
            font-size: 12px !important;
          }

          .csmarin-group-logo {
            height: 19px !important;
          }

          .csmarin-brands-area {
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 10px !important;
          }

          .csmarin-sanmoji-logo img {
            height: 19px !important;
          }

          .csmarin-hub-logo img {
            height: 28px !important;
          }

          .csmarin-brand-link img {
            height: 22px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .csmarin-brand-link {
            transition: none !important;
          }
        }
      </style>

      <footer class="csmarin-footer-container">
        <div class="csmarin-footer-inner">

          <!-- 左：キャッチコピー ＋ CSMGROUPロゴ -->
          <div class="csmarin-left-area">
            <p class="csmarin-catchcopy">翔べ。羽ばたけ。</p>
            <img
              src="https://res.cloudinary.com/oq5ci33v/image/upload/v1789558706/CSMGROUP%E3%83%AD%E3%82%B3%E3%82%99.png"
              alt="CSMGROUP"
              class="csmarin-group-logo">
          </div>

          <!-- 右：CSM三文字 ｜ CSM-Hub ｜ CREATIVESTUDIO眞凛 -->
          <div class="csmarin-brands-area">

            <!-- CSM三文字ロゴ -->
            <div class="csmarin-sanmoji-logo" title="CSM三文字">
              <img
                src="https://res.cloudinary.com/oq5ci33v/image/upload/v1797767189/CSM%E4%B8%89%E6%96%87%E5%AD%97.png"
                alt="CSM三文字">
            </div>

            <span class="csmarin-divider" aria-hidden="true"></span>

            <!-- CSM-Hubロゴ（将来リンク化する場合は <a> に変更） -->
            <div class="csmarin-hub-logo" title="CSM-Hub">
              <img
                src="https://res.cloudinary.com/oq5ci33v/image/upload/v1792673835/CSM-Hub%E3%83%AD%E3%82%B3%E3%82%99.png"
                alt="CSM-Hub">
            </div>

            <span class="csmarin-divider" aria-hidden="true"></span>

            <!-- CREATIVESTUDIO眞凛（csmarin.comへリンク） -->
            <a href="https://csmarin.com"
               class="csmarin-brand-link"
               target="_blank"
               rel="noopener noreferrer">
              <img
                src="https://res.cloudinary.com/oq5ci33v/image/upload/v1789803772/CS%E7%9C%9E%E5%87%9B%E6%96%B0%E3%83%AD%E3%82%B3%E3%82%99%E5%92%8C%E6%96%87%E9%9D%92%E8%B5%A4%E9%80%8F%E9%81%8E.png"
                alt="CREATIVESTUDIO眞凛">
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
