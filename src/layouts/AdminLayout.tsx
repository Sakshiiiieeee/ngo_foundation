import { useEffect, useState } from 'react';
import { ArrowUpRight, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { adminNavigation } from '../app/config/institutions';
import { useDemoStore } from '../app/store/useDemoStore';

export function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { store } = useDemoStore();
  const currentPage = adminNavigation.find((item) => item.path === location.pathname)?.label ?? 'Demo sign in';

  useEffect(() => {
    document.title = `${currentPage} | ABHIDNYA FOUNDATION Demo Admin`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = `${currentPage} in the ABHIDNYA FOUNDATION browser-only demonstration administration workspace.`;
  }, [currentPage]);

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar${menuOpen ? ' admin-sidebar--open' : ''}`}>
        <NavLink to="/admin" className="admin-brand"><img className="admin-brand__logo" src="/logos/abhidnya-foundation.png" alt="ABHIDNYA FOUNDATION official logo"/><span><strong>Abhidnya</strong><small>DEMO ADMIN</small></span></NavLink>
        <p className="sidebar-label">WORKSPACE</p>
        <nav aria-label="Admin navigation">
          {adminNavigation.map((item, index) => {
            const Icon = index === 0 ? LayoutDashboard : undefined;
            return <NavLink key={item.path} to={item.path} end={index === 0} onClick={() => setMenuOpen(false)}>{Icon && <Icon size={17} />}{item.label}</NavLink>;
          })}
        </nav>
        <div className="sidebar-foot"><span className="status-dot" /> Demo mode · browser only<br/><small>{store.institutions.length} connected identities</small></div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar"><button className="icon-button admin-menu-toggle" aria-label={menuOpen ? 'Close admin navigation' : 'Open admin navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button><div><span className="topbar-kicker">CENTRAL ADMIN / DEMONSTRATION</span><strong>{currentPage}</strong></div><div className="topbar-actions"><NavLink className="topbar-link" to="/">View website <ArrowUpRight size={15} /></NavLink>{sessionStorage.getItem('abhidnya-demo-admin')==='true'&&<button className="topbar-logout" onClick={()=>{sessionStorage.removeItem('abhidnya-demo-admin');navigate('/admin/login')}}><LogOut size={14}/> Exit demo</button>}</div></header>
        <main className="admin-content"><Outlet /></main>
      </div>
    </div>
  );
}
