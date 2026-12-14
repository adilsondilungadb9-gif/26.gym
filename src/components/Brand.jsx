import logo from '../assets/logo-sem-fundo.png';

export default function Brand({ footer = false }) {
      const className = footer ? 'brand footer-brand' : 'brand';

      return (
            <a className={className} href="#inicio" aria-label="26.gym início">
                  <img className="brand-logo" src={logo} alt="26 Gym Life Club" />
            </a>
      );
}
