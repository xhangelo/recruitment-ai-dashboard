import logoMark from '../assets/icons/logo-mark.svg';
import logoN from '../assets/icons/logo-n.svg';
import logoX from '../assets/icons/logo-x.svg';

// XN Portal logo, composed from the Figma layers (positions are percentage insets).
export default function Logo() {
  return (
    <div className="logo" aria-label="XN Portal">
      <img className="logo__mark" src={logoMark} alt="" />
      <img className="logo__x" src={logoX} alt="" />
      <img className="logo__n" src={logoN} alt="" />
      <span className="logo__text">Portal</span>
    </div>
  );
}
