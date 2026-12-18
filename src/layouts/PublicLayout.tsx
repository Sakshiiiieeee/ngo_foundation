import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { foundationNavigation, instituteNavigation, institutions } from '../app/config/institutions';
import { useDemoStore } from '../app/store/useDemoStore';

interface PublicLayoutProps {
  institutionIndex: 0 | 1 | 2;
}

export function PublicLayout({ institutionIndex }: PublicLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const config = institutions[institutionIndex];
  const { store, storageError } = useDemoStore();
  const institution = store.institutions.find((item) => item.id === config.id)!;
  const isFoundation = institutionIndex === 0;
  const navigation = isFoundation ? foundationNavigation : instituteNavigation(config.basePath);
  const ctaPath = isFoundation ? '/events' : `${config.basePath}/contact`;
  const ctaLabel = isFoundation ? 'Explore events' : 'Enquire now';

  useEffect(() => {
    const sections: Record<string, string> = { about: 'About', institutions: 'Our institutions', initiatives: 'Initiatives', events: 'Events', gallery: 'Gallery', videos: 'Videos', contact: 'Contact', courses: 'Courses', 'not-found': 'Page Not Found' };
    const pathParts = location.pathname.split('/').filter(Boolean);
    const section = isFoundation ? pathParts[0] : pathParts[1];
    const detail = pathParts.length > (isFoundation ? 1 : 2);
    const detailLabel = detail ? pathParts.at(-1)?.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : '';
    const page = detailLabel || sections[section] || 'Home';
    const title = isFoundation ? `${page} | ABHIDNYA FOUNDATION` : `${page} | ${institution.shortName} · ABHIDNYA FOUNDATION`;
    document.title = title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.append(description);
    }
    description.content = `${page} at ${institution.name}. Learn about education, skills and community initiatives. Frontend demonstration content is clearly identified.`;
  }, [institution.name, institution.shortName, isFoundation, location.pathname]);

  return (
    <div className="public-shell" style={{ '--institution-accent': institution.accent } as React.CSSProperties}>
      <div className="demo-strip">DEMO DATA · Illustrative sample content · Please use fictional details in forms</div>
      <header className="site-header">
        <NavLink className="brand" to={isFoundation ? '/' : config.basePath} onClick={() => setMenuOpen(false)}>
          <img className={`brand__logo${isFoundation ? ' brand__logo--foundation' : ''}`} src={config.logo} alt={config.logoAlt} />
          <span><strong>{isFoundation ? 'ABHIDNYA' : institution.name}</strong><small>{isFoundation ? 'FOUNDATION' : 'A FOUNDATION INITIATIVE'}</small></span>
        </NavLink>
        <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.label === 'Home'} onClick={() => setMenuOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <NavLink className="nav-cta" to={ctaPath} onClick={() => setMenuOpen(false)}>{ctaLabel}<ArrowUpRight size={15} /></NavLink>
          {!isFoundation && <NavLink className="foundation-back" to="/">Back to foundation</NavLink>}
        </nav>
      </header>
      {storageError && <div className="storage-alert" role="alert">{storageError}</div>}
      <main><Outlet /></main>
      <footer className="site-footer">
        <div className="footer-main">
          <div><img className={`footer-logo${isFoundation ? ' footer-logo--foundation' : ''}`} src={config.logo} alt={config.logoAlt} /><p className="eyebrow">A shared commitment to opportunity</p><h2>Skills open doors.<br />Community builds futures.</h2></div>
          <p className="footer-note">ABHIDNYA FOUNDATION and its learning initiatives. This frontend demonstration uses sample content; organisational details and media are pending approval.</p>
          <div className="footer-links"><NavLink to={config.basePath ? `${config.basePath}/about` : '/about'}>About</NavLink><NavLink to={config.basePath || '/institutions'}>{config.basePath ? 'Home' : 'Institutions'}</NavLink><NavLink to={config.basePath ? `${config.basePath}/contact` : '/contact'}>Contact</NavLink><NavLink to="/admin">Demo admin</NavLink>{Object.entries(institution.socialLinks??{}).filter(([,url])=>/^https?:\/\//i.test(url)).map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}</div>
        </div>
        <div className="footer-bottom"><span>© ABHIDNYA FOUNDATION · FRONTEND DEMO</span><span>Contact details and social links to be confirmed</span></div>
      </footer>
    </div>
  );
}
