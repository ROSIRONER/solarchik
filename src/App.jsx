import { NavLink, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import TechnologyPage from './pages/TechnologyPage';
import DeliveryPage from './pages/DeliveryPage';
import ContactsPage from './pages/ContactsPage';

const navItems = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/technology', 'О технологии'],
  ['/delivery', 'Доставка и оплата'],
  ['/contacts', 'Контакты'],
];

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="header glass">
        <div className="container nav-wrap">
          <NavLink to="/" className="logo">SolarChik</NavLink>
          <button className="menu-btn" onClick={() => setOpen((s) => !s)} aria-label="Открыть меню">☰</button>
          <nav className={`nav ${open ? 'open' : ''}`}>
            {navItems.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
            ))}
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/delivery" element={<DeliveryPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
      </Routes>

      <footer className="footer glass">
        <div className="container footer-wrap">
          <p>© 2026 SolarChik · Российский онлайн-магазин соларографических камер</p>
          <p>Тел: +7 (495) 123-45-67</p>
        </div>
      </footer>
    </div>
  );
}
