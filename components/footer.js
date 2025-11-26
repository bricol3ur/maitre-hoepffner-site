class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: #000e4d;
          color: white;
          padding: 3rem 2rem;
          font-size: 0.9rem;
        }
        
        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        
        .footer-logo {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #ffbb1a;
        }
        
        .footer-about {
          margin-bottom: 1rem;
          line-height: 1.6;
        }
        
        .footer-heading {
          font-size: 1.1rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #ffbb1a;
        }
        
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .footer-link {
          color: white;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-link:hover {
          color: #ffbb1a;
        }
        
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .copyright {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-link {
          color: white;
          transition: color 0.3s ease;
        }
        
        .social-link:hover {
          color: #ffbb1a;
        }
      </style>
      
      <div class="footer-container">
        <div>
          <div class="footer-logo">Maître Hoepffner</div>
          <p class="footer-about">
            Avocat à Cognac depuis plus de 25 ans, Maître Patrick Hoepffner met son expérience au service des particuliers, des entrepreneurs et des collectivités.
          </p>
          <div class="social-links">
            <a href="#" class="social-link"><i data-feather="facebook"></i></a>
            <a href="#" class="social-link"><i data-feather="linkedin"></i></a>
            <a href="#" class="social-link"><i data-feather="twitter"></i></a>
          </div>
        </div>
        
        <div>
          <h3 class="footer-heading">Navigation</h3>
          <div class="footer-links">
            <a href="index.html" class="footer-link">Accueil</a>
            <a href="domaines-de-competences.html" class="footer-link">Domaines de compétences</a>
            <a href="galerie-photos.html" class="footer-link">Galerie photos</a>
            <a href="nous-contacter.html" class="footer-link">Nous contacter</a>
          </div>
        </div>
        
        <div>
          <h3 class="footer-heading">Contact</h3>
          <div class="contact-info">
            <div class="contact-item">
              <i data-feather="map-pin"></i>
              <span>113 Avenue Victor Hugo, 16100 Cognac</span>
            </div>
            <div class="contact-item">
              <i data-feather="phone"></i>
              <span>05 45 35 11 68</span>
            </div>
            <div class="contact-item">
              <i data-feather="mail"></i>
              <span>contact@avocat-hoepffner.fr</span>
            </div>
          </div>
        </div>
        
        <div>
          <h3 class="footer-heading">Informations</h3>
          <div class="footer-links">
            <a href="#" class="footer-link">Mentions légales</a>
            <a href="#" class="footer-link">Politique de confidentialité</a>
            <a href="#" class="footer-link">Gestion des cookies</a>
          </div>
        </div>
      </div>
      
      <div class="copyright">
        © ${new Date().getFullYear()} Cabinet de Maître Patrick Hoepffner – Avocat à Cognac. Tous droits réservés.
      </div>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);