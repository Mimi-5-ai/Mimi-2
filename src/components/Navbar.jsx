export default function Navbar({ onLogoClick }) {
  return (
    <nav className="site-nav" aria-label="التنقل الرئيسي">
      <div className="site-nav-inner">
        <button type="button" className="brand-button" onClick={onLogoClick} aria-label="العودة إلى الرئيسية">
          <svg viewBox="320 460 960 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="textGradient" x1="420" y1="520" x2="1180" y2="610" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#172e12"/>
                <stop offset="50%" stopColor="#122e19"/>
                <stop offset="100%" stopColor="#0a1d2d"/>
              </linearGradient>
              <style>{`.brand { font-family: "Cormorant Garamond", "Didot", "Bodoni MT", "Times New Roman", serif; font-weight: 500; letter-spacing: 24px; }`}</style>
            </defs>
            <text x="800" y="640" textAnchor="middle" className="brand" fontSize="172" fill="url(#textGradient)">SOUL</text>
          </svg>
        </button>
      </div>
    </nav>
  );
}