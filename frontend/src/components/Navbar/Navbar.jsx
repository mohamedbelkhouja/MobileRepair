import React, { useEffect, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import menu_icon from '../../assets/menu.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  // Scroll → navbar sticky
  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Vérifier login/role
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');
    setIsLoggedIn(!!token);
    setRole(storedRole);
  }, []);

  const toggleMenu = () => setMobileMenu(!mobileMenu);
  const handleLinkClick = () => setMobileMenu(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsLoggedIn(false);
    setRole(null);
    setMobileMenu(false);
    window.location.href = '/';
  };

  return (
    <nav className={`navbar ${sticky ? 'dark-nav' : ''}`}>
      {/* Logo */}
      <Link to="/">
        <img src={logo} alt="Logo" className="logo" />
      </Link>

      {/* Menu principal */}
      <ul className={mobileMenu ? 'nav-links show' : 'nav-links'}>
        <li><Link to="/" onClick={handleLinkClick}>Accueil</Link></li>
        <li><a href="#about" onClick={handleLinkClick}>À propos</a></li>
        <li><a href="#programs" onClick={handleLinkClick}>Boutique</a></li>
<li>
  <Link to="/reviews" onClick={handleLinkClick}>
    Les avis
  </Link>
</li>
        <li>
          <Link to="/products" onClick={handleLinkClick}>
            Produits
          </Link>
        </li>

        {/* Pas connecté */}
        {!isLoggedIn && (
          <li>
            <Link to="/login" onClick={handleLinkClick} >
              Login
            </Link>
          </li>
        )}

        {/* Connecté */}
        {isLoggedIn && (
          <>
            <li>
              <Link to="/change-password" onClick={handleLinkClick}>
                Mot de passe
              </Link>
            </li>
            <li>
              <Link to="/reviews/new" onClick={handleLinkClick}>
                Ajouter Avis
              </Link>
            </li>
            <li>
              <Link to="/device-list" onClick={handleLinkClick}>
                Appareils réparés
              </Link>
            </li>
            <li>
            <Link to="/upload-profile" onClick={handleLinkClick}>
              Ajouter Photo de profil
            </Link>
          </li>


            {/* Admin */}
            {role === 'admin' && (
              <li>
                <Link to="/signup" onClick={handleLinkClick}>
                  Signup
                </Link>
              </li>
            )}

            {/* Admin + Employé */}
            {(role === 'admin' || role === 'employe') && (
              <>
                <li>
                  <Link to="/devices" onClick={handleLinkClick}>
                    Ajouter Appareils
                  </Link>
                </li>
                <li>
                  <Link to="/products" onClick={handleLinkClick}>
                    Gérer Produits
                  </Link>
                </li>
                    <li>
      <Link to="/tickets" onClick={handleLinkClick}>
        Créer Ticket
      </Link>
    </li>
              </>
            )}

            {/* Logout */}
            <li>
              <button className="btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}

        {/* Bouton fermer mobile */}
        {mobileMenu && (
          <button className="close-menu" onClick={() => setMobileMenu(false)}>✕</button>
        )}
      </ul>

      {/* Icône hamburger */}
      <img
        src={menu_icon}
        alt="Menu"
        className="menu-icon"
        onClick={toggleMenu}
      />
    </nav>
  );
};

export default Navbar;
