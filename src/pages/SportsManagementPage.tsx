import { ArrowRight, CalendarDays, Flag, Handshake, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../components/ui/PageIntro';

const areas = [
  { title: 'Sports Event Management', description: 'Explore planning, coordination and the practical roles that support organised sports activities.', icon: CalendarDays },
  { title: 'Teamwork and Leadership', description: 'Encourage collaboration, communication and shared responsibility through sport.', icon: Handshake },
  { title: 'Sports Development', description: 'Support structured opportunities for people to learn, practise and participate in sports.', icon: Flag },
  { title: 'Youth Participation', description: 'Create welcoming ways for young people to take part and contribute.', icon: UsersRound },
];

export function SportsManagementPage() {
  return <>
    <PageIntro eyebrow="ABHIDNYA FOUNDATION · INITIATIVE" title="Sports Management & Development" description="Sports Management & Development focuses on promoting organised sporting activities, teamwork, leadership and opportunities for young people to participate in structured sports initiatives." />
    <section className="content-section sports-page">
      <div className="sports-page__intro"><span className="eyebrow">A SEPARATE FOUNDATION INITIATIVE</span><h2>Participation, teamwork and opportunity.</h2><p>Sports management connects the people, planning and activities that make organised participation possible. This section describes an initiative focus, not a claim that a specific programme or event has already taken place.</p></div>
      <div className="sports-areas">{areas.map(({ title, description, icon: Icon }, index) => <article className="sports-area" key={title}><span className="sports-area__number">0{index + 1}</span><span className="sports-area__icon"><Icon size={23}/></span><h3>{title}</h3><p>{description}</p></article>)}</div>
      <aside className="sports-photo-note"><span className="sports-photo-note__mark"><Flag size={25}/></span><div><strong>Sports photography</strong><p>No sports-specific photograph was present in the supplied image folder, so unrelated community photographs are not presented as sports activity.</p></div></aside>
      <div className="sports-cta"><div><p className="eyebrow">GET INVOLVED</p><h2>Interested in sports management and development?</h2><p>Use the enquiry form to share your interest. No programme schedule or eligibility is being promised here.</p></div><Link className="button button--teal" to="/contact">Enquire about this initiative <ArrowRight size={17}/></Link></div>
    </section>
  </>;
}
