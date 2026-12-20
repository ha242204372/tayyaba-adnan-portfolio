import {Calendar,Mail,MessageCircle,ArrowUpRight} from 'lucide-react';
import {SITE_CONTENT} from '@/data/content';
export const discovery=SITE_CONTENT.contact.whatsappUrl+'?text='+encodeURIComponent('Hello Tayyaba, I’d like to schedule a 30-minute discovery call about an enterprise project. What times are available?');
export default function ExecutiveBooking({profile,calendly,github}){
 const link=profile.linkedin_url;
 return <div className="exec-wrap"><section id="advisory" className="exec-section exec-book text-center px-5 rounded-3xl border border-primary/30">
 <p className="exec-label">05 / Executive advisory</p><h2 className="max-w-3xl mx-auto">Planning an Enterprise Software Venture or Technical Advisory?</h2>
 <div className="flex flex-wrap justify-center gap-3">
 <a className="exec-btn gold" href={calendly||discovery} target="_blank" rel="noreferrer"><Calendar size={16}/> {calendly?'Book':'Request'} a 30-minute discovery call</a>
 <a className="exec-btn" href={SITE_CONTENT.contact.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>
 <a className="exec-btn" href={`mailto:${profile.email||SITE_CONTENT.contact.email}`}><Mail size={16}/> Email Tayyaba</a></div>
 {calendly&&<iframe title="Schedule a 30-minute discovery call" src={calendly} loading="lazy" className="w-full mt-6 h-[720px] rounded-2xl"/>}</section>
 <footer className="flex flex-wrap gap-5 items-center justify-between py-10 text-muted-foreground text-xs"><span>© 2026 Tayyaba Adnan · VizPro Solutions</span><span>GMT+3 · EU/US Remote Ready</span><div className="flex flex-wrap gap-4">{[[link,'LinkedIn Executive Profile'],[github,'GitHub Architecture Repos']].map(([url,label])=>url?.startsWith('https://')&&<a key={label} href={url} target="_blank" rel="noreferrer" className="inline-flex gap-1 hover:text-primary">{label}<ArrowUpRight size={14}/></a>)}</div></footer></div>
}