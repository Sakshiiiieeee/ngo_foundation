import { ArrowDown, ArrowRight, BookOpen, HeartHandshake, Lightbulb, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { foundationPhotos } from '../../app/data/photographs';
import { useDemoStore } from '../../app/store/useDemoStore';

const pathways = [
  { title: 'LEARN', copy: 'Education and knowledge.', href: '/initiatives/education-awareness', icon: BookOpen, tone: 'learn' },
  { title: 'BUILD', copy: 'Skills and opportunities.', href: '/initiatives/skill-development', icon: Lightbulb, tone: 'build' },
  { title: 'BELONG', copy: 'Community, inclusion and togetherness.', href: '/initiatives/community-workshops', icon: HeartHandshake, tone: 'belong' },
];

export function FoundationHomeHero() {
  const { store } = useDemoStore();
  return <>
    <section className="foundation-hero" aria-labelledby="foundation-hero-title">
      <img className="foundation-hero__image" src={foundationPhotos[0].src} alt={foundationPhotos[0].alt} fetchPriority="high" />
      <div className="foundation-hero__copy">
        <p className="eyebrow">ABHIDNYA FOUNDATION · LEARN · BUILD · BELONG</p>
        <h1 id="foundation-hero-title">{store.content.headline}</h1>
        <p>{store.content.introduction}</p>
        <div className="foundation-hero__actions">
          <Link className="button button--teal" to={store.content.ctaPath}> {store.content.ctaText} <MoveUpRight size={17}/></Link>
          <Link className="button button--outline" to="#pathways">Explore More <ArrowDown size={17}/></Link>
        </div>
      </div>
    </section>
    <section className="pathways-section" id="pathways" aria-label="Our pathways">
      {pathways.map(({ title, copy, href, icon: Icon, tone }) => <Link className={`pathway-card pathway-card--${tone}`} to={href} key={title}>
        <span className="pathway-card__icon"><Icon size={22}/></span><span className="pathway-card__content"><strong>{title}</strong><span>{copy}</span></span><ArrowRight className="pathway-card__arrow" size={19}/>
      </Link>)}
    </section>
  </>;
}
