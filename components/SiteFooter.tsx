import IconInstagram from './icons/IconInstagram'
import IconBooksy from './icons/IconBooksy'

export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Kontakt">
      <div className="site-footer__inner">
        <div className="site-footer__contact">
          <p className="site-footer__salon-name">Polka</p>
          <p className="site-footer__line">Fryzjerstwo Trychologiczne · Gliwice</p>
          <p className="site-footer__line">ul. Daszyńskiego 226B</p>
          <p className="site-footer__line">
            <a href="tel:+48575509531" className="site-footer__link">
              575 509 531
            </a>
          </p>
        </div>
        <div className="site-footer__socials" aria-label="Social media">
          <a
            href="https://www.instagram.com/salonpolka.gliwice/"
            className="site-footer__social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <IconInstagram className="site-footer__social-icon" />
            <span className="site-footer__social-label">Instagram</span>
          </a>
          <a
            href="https://booksy.com/pl-pl/dl/show-business/298223"
            className="site-footer__social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Booksy"
          >
            <IconBooksy className="site-footer__booksy-logo" />
            <span className="site-footer__social-label">Booksy</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
