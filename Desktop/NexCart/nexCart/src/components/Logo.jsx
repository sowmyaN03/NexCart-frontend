import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/styles.css';

// The logo is now served from the public directory. We no longer
// import it, which prevents it from being bundled into the JS.
// Use the static path `/logo.png` throughout the component.

export function Logo() {
  const navigate = useNavigate();
  
  const handleLogoClick = () => {
    navigate('/customerhome');
  };

  useEffect(() => {
    // ensure favicon uses public logo (index.html already points to
    // /logo.png but we reinforce it here in case it was changed).
    const setFavicon = (href) => {
      let link = document.querySelector('link[rel~="icon"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = href;
    };

    setFavicon('/logo.png');
  }, []);

  return (
    <div className="logo" onClick={handleLogoClick}>
      <img
        src="/logo.png"
        alt="NexCart logo"
        className="logo-img"
        onError={(e) => {
          e.target.onerror = null;
          e.target.style.display = 'none';
        }}
      />
      <span className="logo-text">NexCart</span>
    </div>
  );
}

export default Logo;
