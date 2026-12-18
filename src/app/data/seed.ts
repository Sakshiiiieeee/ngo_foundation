import type { DemoStore, EventRecord, ProgrammeRecord } from '../models';
import { foundationPhotos } from './photographs';

const now = new Date().toISOString();
const eventSeeds: Array<Omit<EventRecord, 'createdAt' | 'attendanceCount'> & { createdAt?: string }> = [
  { id:'evt-foundation-01', institutionId:'foundation', slug:'community-learning-day', title:'Community Learning Day', category:'Community workshop', startsAt:'2027-01-24T10:00:00+05:30', venue:'Pune · venue to be confirmed', description:'A sample community learning session with practical activities and open conversation.', capacity:60, publication:'published', status:'open' },
  { id:'evt-infotech-01', institutionId:'sanas-infotech', slug:'digital-skills-open-house', title:'Digital Skills Open House', category:'Digital skills', startsAt:'2027-02-06T11:00:00+05:30', venue:'Pune · venue to be confirmed', description:'A provisional demonstration workshop introducing everyday digital skills.', capacity:40, publication:'published', status:'open' },
  { id:'evt-institute-01', institutionId:'sanas-institute', slug:'skills-discovery-workshop', title:'Skills Discovery Workshop', category:'Skill development', startsAt:'2027-02-20T10:30:00+05:30', venue:'Pune · venue to be confirmed', description:'A sample workshop for exploring personal strengths and practical learning pathways.', capacity:35, publication:'published', status:'open' },
  { id:'evt-foundation-02', institutionId:'foundation', slug:'women-wellbeing-conversation', title:'Women’s Wellbeing Conversation', category:'Community workshop', startsAt:'2027-03-08T15:00:00+05:30', venue:'Pune · venue to be confirmed', description:'A proposed community conversation. Date and venue are sample details for this demo.', capacity:45, publication:'published', status:'open' },
  { id:'evt-infotech-02', institutionId:'sanas-infotech', slug:'creative-coding-introduction', title:'Creative Coding: An Introduction', category:'Technology', startsAt:'2027-03-21T10:00:00+05:30', venue:'Pune · venue to be confirmed', description:'An illustrative introduction to coding concepts, pending programme approval.', capacity:30, publication:'published', status:'open' },
  { id:'evt-institute-02', institutionId:'sanas-institute', slug:'career-readiness-lab', title:'Career Readiness Lab', category:'Learning workshop', startsAt:'2027-04-04T11:00:00+05:30', venue:'Pune · venue to be confirmed', description:'A sample session about workplace communication and practical skill building.', capacity:40, publication:'published', status:'open' },
  { id:'evt-foundation-03', institutionId:'foundation', slug:'education-awareness-session', title:'Education Awareness Session', category:'Education', startsAt:'2026-11-22T10:00:00+05:30', venue:'Pune · sample venue', description:'A past sample event record used to demonstrate archive and date filters.', capacity:50, publication:'published', status:'closed' },
  { id:'evt-infotech-03', institutionId:'sanas-infotech', slug:'digital-literacy-workshop', title:'Digital Literacy Workshop', category:'Digital skills', startsAt:'2026-10-12T11:00:00+05:30', venue:'Pune · sample venue', description:'A past sample event record used to demonstrate event history.', capacity:32, publication:'published', status:'closed' },
  { id:'evt-institute-03', institutionId:'sanas-institute', slug:'learning-pathways-meetup', title:'Learning Pathways Meetup', category:'Skill development', startsAt:'2026-09-18T10:00:00+05:30', venue:'Pune · sample venue', description:'A past sample event record for the demonstration archive.', capacity:36, publication:'published', status:'closed' },
  { id:'evt-foundation-04', institutionId:'foundation', slug:'proposed-community-session', title:'Proposed Community Session', category:'Community workshop', startsAt:'2027-05-16T10:00:00+05:30', venue:'To be confirmed', description:'Unpublished sample event. It remains hidden from public event listings.', capacity:25, publication:'draft', status:'closed' },
  { id:'evt-infotech-04', institutionId:'sanas-infotech', slug:'technology-awareness-day', title:'Technology Awareness Day', category:'Technology', startsAt:'2027-04-18T10:00:00+05:30', venue:'To be confirmed', description:'Cancelled sample event used to demonstrate registration safeguards.', capacity:25, publication:'published', status:'cancelled' },
  { id:'evt-institute-04', institutionId:'sanas-institute', slug:'sample-session-archived', title:'Sample Archived Session', category:'Learning workshop', startsAt:'2026-07-11T10:00:00+05:30', venue:'Pune · sample venue', description:'An archived sample event record.', capacity:25, publication:'archived', status:'closed' },
  { id:'evt-foundation-sports', institutionId:'foundation', slug:'sports-management-development-programme', title:'Sports Management & Development Programme', category:'Sports Management', startsAt:'', eventPeriod:'past', venue:'To be confirmed', description:'An initiative focused on introducing sports management concepts, encouraging teamwork, developing leadership abilities and promoting organised sports activities.', capacity:0, publication:'published', status:'closed' },
];

const programmes: ProgrammeRecord[] = [
  { id:'course-it-basics', institutionId:'sanas-infotech', createdAt:now, type:'course', slug:'digital-foundations', title:'Digital Foundations', category:'Technology', description:'Provisional sample course covering everyday computer and internet skills.', duration:'Sample: 8 weeks', mode:'Sample: in person', publication:'published', topics:['Computer essentials','Online safety','Digital communication'] },
  { id:'course-web', institutionId:'sanas-infotech', createdAt:now, type:'course', slug:'web-design-introduction', title:'Introduction to Web Design', category:'Technology', description:'A provisional course concept about visual layouts and basic web development.', duration:'Sample: 10 weeks', mode:'Sample: blended', publication:'published', topics:['Visual layout','HTML and CSS concepts','Portfolio practice'] },
  { id:'course-office', institutionId:'sanas-infotech', createdAt:now, type:'course', slug:'office-productivity', title:'Office Productivity Skills', category:'Digital skills', description:'Sample learning content for common office productivity workflows.', duration:'Sample: 6 weeks', mode:'Sample: in person', publication:'published', topics:['Documents','Spreadsheets','Presentations'] },
  { id:'course-career', institutionId:'sanas-institute', createdAt:now, type:'course', slug:'workplace-readiness', title:'Workplace Readiness', category:'Employability', description:'A proposed sample learning pathway; final course details require approval.', duration:'Sample: 6 weeks', mode:'Sample: in person', publication:'published', topics:['Communication','Teamwork','Interview practice'] },
  { id:'course-enterprise', institutionId:'sanas-institute', createdAt:now, type:'course', slug:'enterprise-basics', title:'Enterprise Basics', category:'Entrepreneurship', description:'Sample content introducing enterprise planning and customer discovery.', duration:'Sample: 8 weeks', mode:'Sample: blended', publication:'published', topics:['Ideas and customers','Cost planning','Pitch practice'] },
  { id:'course-community', institutionId:'sanas-institute', createdAt:now, type:'course', slug:'community-facilitation', title:'Community Facilitation', category:'Community learning', description:'A provisional short course concept for group learning and facilitation.', duration:'Sample: 5 weeks', mode:'Sample: in person', publication:'published', topics:['Group learning','Listening skills','Activity planning'] },
  { id:'initiative-awareness', institutionId:'foundation', createdAt:now, type:'initiative', slug:'education-awareness', title:'Education Awareness', category:'Proposed category', description:'A proposed initiative category for sharing education information with communities.', duration:'', mode:'', publication:'published', topics:[] },
  { id:'initiative-skills', institutionId:'foundation', createdAt:now, type:'initiative', slug:'skill-development', title:'Skill Development', category:'Proposed category', description:'A proposed category for practical skill learning and community workshops.', duration:'', mode:'', publication:'published', topics:[] },
  { id:'initiative-workshops', institutionId:'foundation', createdAt:now, type:'initiative', slug:'community-workshops', title:'Community Workshops', category:'Proposed category', description:'A proposed category for local learning sessions and community conversations.', duration:'', mode:'', publication:'published', topics:[] },
];

const imagePaths = foundationPhotos.map((photo) => photo.src);
const albumCovers = [0, 3, 2, 1, 3, 8];

export function createSeedStore(): DemoStore {
  return {
    version:1,
    institutions:[
      { id:'foundation', name:'ABHIDNYA FOUNDATION', shortName:'Abhidnya Foundation', description:'A foundation connecting education, skills and community initiatives.', accent:'#087F80', email:'', phone:'', address:'Contact details to be confirmed', socialLinks:{website:'',instagram:'',facebook:'',youtube:''} },
      { id:'sanas-infotech', name:'Sanas Infotech', shortName:'Sanas Infotech', description:'A technology and digital-skills learning initiative. Course examples are provisional demo content.', accent:'#2877B8', email:'', phone:'', address:'Contact details to be confirmed', socialLinks:{website:'',instagram:'',facebook:'',youtube:''} },
      { id:'sanas-institute', name:"Sanas Institute of Technology & Skill Development", shortName:"Sana's Institute", description:'A skill-development institute presented with provisional demo content.', accent:'#7252A5', email:'skills.sitsd9@gmail.com', phone:'+91 9096662900', address:'Pune · profile-provided addresses require confirmation', socialLinks:{website:'',instagram:'',facebook:'',youtube:''} },
    ],
    events:eventSeeds.map((event)=>({...event, createdAt:now, attendanceCount:0})),
    registrations:[
      { id:'reg-demo-001', reference:'ABH-26-001', institutionId:'foundation', eventId:'evt-foundation-01', fullName:'Aarav Kulkarni', contact:'aarav.demo@example.test', city:'Pune', consent:true, attended:false, createdAt:'2026-12-10T08:30:00.000Z' },
      { id:'reg-demo-002', reference:'ABH-26-002', institutionId:'sanas-infotech', eventId:'evt-infotech-01', fullName:'Mira Deshmukh', contact:'mira.demo@example.test', city:'Pune', consent:true, attended:true, createdAt:'2026-12-11T08:30:00.000Z' },
      { id:'reg-demo-003', reference:'ABH-26-003', institutionId:'sanas-institute', eventId:'evt-institute-01', fullName:'Kabir Joshi', contact:'+919000000003', city:'Pune', consent:true, attended:false, createdAt:'2026-12-12T08:30:00.000Z' },
    ],
    programmes,
    enquiries:[
      { id:'enq-demo-001', reference:'ENQ-26-001', institutionId:'foundation', name:'Ira Patil', email:'ira.demo@example.test', phone:'', subject:'Volunteer interest', programmeId:'', message:'I would like to learn about volunteering opportunities.', status:'new', internalNote:'', createdAt:'2026-12-12T10:00:00.000Z' },
      { id:'enq-demo-002', reference:'ENQ-26-002', institutionId:'sanas-infotech', name:'Neil Shah', email:'neil.demo@example.test', phone:'', subject:'Programme enquiry', programmeId:'course-web', message:'Please share more about this sample course.', status:'in-progress', internalNote:'Demo follow-up note.', createdAt:'2026-12-13T10:00:00.000Z' },
      { id:'enq-demo-003', reference:'ENQ-26-003', institutionId:'sanas-institute', name:'Tara More', email:'', phone:'+919000000004', subject:'General enquiry', programmeId:'', message:'I would like to know more about the institute.', status:'resolved', internalNote:'Sample resolved enquiry.', createdAt:'2026-12-14T10:00:00.000Z' },
    ],
    albums:Array.from({length:6},(_,index)=>{
      const entity=['foundation','sanas-infotech','sanas-institute'][index%3] as DemoStore['institutions'][number]['id'];
      const names=['Community learning moments','Digital skills workshop','Learning pathways','Education conversations','Technology in practice','Skills discovery'];
      const coverIndex=albumCovers[index];
      return { id:`album-demo-${index+1}`, institutionId:entity, createdAt:now, slug:names[index].toLowerCase().replaceAll(' ','-'), title:names[index], description:'Photographs supplied for this website. Organisational and event provenance has not been independently confirmed.', category:index===1||index===4?'Technology training':'Education and community', eventId:'', images:Array.from({length:4},(_,offset)=>imagePaths[(coverIndex+offset)%imagePaths.length]), publication:'published' as const };
    }),
    videos:[{
      id:'video-skill-india-anthem', institutionId:'foundation', createdAt:now,
      slug:'skill-india-anthem', title:'Skill India Anthem',
      description:'External educational resource from MSDE Skill India. This video was not produced by ABHIDNYA FOUNDATION or Sanas Institute of Technology & Skill Development.',
      category:'External educational resource', eventId:'', availability:'unverified',
      youtubeUrl:'https://www.youtube.com/watch?v=8pPm7Y9PyGk',
      channel:'MSDE Skill India', duration:'Approx. 2 min 31 sec', featured:true, publication:'published',
    }],
    users:[
      { id:'user-demo-1', institutionId:'foundation', name:'Demo Super Admin', email:'admin.demo@example.test', role:'Super Admin', createdAt:now },
      { id:'user-demo-2', institutionId:'sanas-infotech', name:'Demo Infotech Admin', email:'infotech.demo@example.test', role:'Institution Admin', createdAt:now },
      { id:'user-demo-3', institutionId:'sanas-institute', name:'Demo Institute Admin', email:'institute.demo@example.test', role:'Institution Admin', createdAt:now },
    ],
    activity:[{ id:'activity-seed', label:'Demo workspace initialized', institutionId:'foundation', createdAt:now }],
    content:{ headline:'Together, We Create a Better Tomorrow.', introduction:'Learn. Build. Belong. Empowering communities through education, opportunity and collective action.', ctaText:'Join Our Mission', ctaPath:'/contact', announcement:'DEMO DATA · Illustrative content pending client approval', featuredEventId:'evt-foundation-01', featuredAlbumId:'album-demo-1', featuredVideoId:'video-skill-india-anthem' },
  };
}
