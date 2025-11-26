class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 50;
          transition: all 0.3s ease;
          background-color: rgba(255, 255, 255, 0.95);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        nav {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1rem 1.5rem; /* aligné sur px-6 */
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-sizing: border-box;
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          color: #000e4d;
          text-decoration: none;
        }

        .logo-wrapper {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: bold;
          color: #000e4d;
        }

        .logo-img {
          height: 32px;      /* correspond à la hauteur disponible dans ta navbar */
          width: auto;
          object-fit: contain;
          display: block;
        }

        
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        
        .nav-link {
          color: #000e4d;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }
        
        .nav-link:hover {
          color: #ffbb1a;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #ffbb1a;
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .mobile-menu-button {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.75rem;
          line-height: 1;
          color: #000e4d;
        }

        .icon-close {
          display: none;
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background-color: white;
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        .mobile-menu.open {
          display: flex;
        }
        
        .active {
          color: #ffbb1a;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          
          .mobile-menu-button {
            display: block;
          }
        }
      </style>

      <nav>
        <a href="index.html" class="logo-wrapper">
          <span class="logo-text">Maître Hoepffner</span>
          
          <span class="logo-container">
            <img src="img/logo_v3.png" alt="" class="logo-img">
          </span>
        </a>

        
        <div class="nav-links">
          <a href="index.html" class="nav-link">Accueil</a>
          <a href="domaines-de-competences.html" class="nav-link">Domaines de compétences</a>
          <a href="galerie-photos.html" class="nav-link">Galerie photos</a>
          <a href="nous-contacter.html" class="nav-link">Nous contacter</a>
        </div>
        
        <button class="mobile-menu-button" aria-label="Ouvrir le menu" aria-expanded="false">
          <span class="icon-open">☰</span>
          <span class="icon-close">✕</span>
        </button>
      </nav>
      
      <div class="mobile-menu">
        <a href="index.html" class="nav-link">Accueil</a>
        <a href="domaines-de-competences.html" class="nav-link">Domaines de compétences</a>
        <a href="galerie-photos.html" class="nav-link">Galerie photos</a>
        <a href="nous-contacter.html" class="nav-link">Nous contacter</a>
      </div>
    `;

    const button = this.shadowRoot.querySelector('.mobile-menu-button');
    const menu = this.shadowRoot.querySelector('.mobile-menu');
    const iconOpen = this.shadowRoot.querySelector('.icon-open');
    const iconClose = this.shadowRoot.querySelector('.icon-close');

    if (!button || !menu || !iconOpen || !iconClose) {
      return; // sécurité au cas où
    }

    const closeMenu = () => {
      menu.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
      iconOpen.style.display = 'inline';
      iconClose.style.display = 'none';
    };

    const openMenu = () => {
      menu.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      iconOpen.style.display = 'none';
      iconClose.style.display = 'inline';
    };

    const toggleMenu = (event) => {
      event.stopPropagation();
      if (menu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    };

    // état initial : fermé
    closeMenu();
    button.addEventListener('click', toggleMenu);

    // fermer en cliquant sur un lien du menu
    this.shadowRoot.querySelectorAll('.mobile-menu a').forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // fermer en cliquant en dehors du composant
    const outsideClickHandler = (e) => {
      if (!this.contains(e.target)) {
        closeMenu();
      }
    };
    document.addEventListener('click', outsideClickHandler);

    // stocker le cleanup pour déconnexion
    this._cleanupOutsideClick = () => {
      document.removeEventListener('click', outsideClickHandler);
    };
  }

  disconnectedCallback() {
    if (this._cleanupOutsideClick) {
      this._cleanupOutsideClick();
    }
  }
}

customElements.define('custom-navbar', CustomNavbar);
