import { NavLink, Outlet } from 'react-router-dom';
const links = [
  ['/', 'Home'], ['/customers', 'Customers'], ['/salespersons', 'Salespersons'],
  ['/product-lines', 'Product lines'], ['/showrooms', 'Showrooms'], ['/sales-orders', 'Sales orders']
];
export default function Layout() {
  return <div className="app-shell">
    <header className="topbar"><div className="brand-mark">F</div><div><h1>Furniture E-Commerce System</h1><p>Sales, showrooms and customer management</p></div></header>
    <nav className="navigation">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav>
    <main className="content"><Outlet /></main>
    <footer>Furniture E-Commerce System · Web Technology and Internet</footer>
  </div>;
}