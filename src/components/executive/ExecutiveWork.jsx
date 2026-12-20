import {useState} from 'react';
import {Blocks,BriefcaseBusiness,Workflow,Plus} from 'lucide-react';
import {motion} from 'framer-motion';
import {Image} from '@/components/ui/image';
import {SITE_CONTENT} from '@/data/content';

const pillars=[
 [Blocks,'Full-Stack Platform Engineering','Next.js, Go and Python services for high-throughput transactions.','We map service boundaries, design APIs and test cloud infrastructure against peak loads.'],
 [BriefcaseBusiness,'Technical Advisory & Managing Direction','Technical due diligence, engineering leadership and team scaling.','I work with founders and CTOs to match hiring, delivery milestones and investment decisions to business risk.'],
 [Workflow,'Enterprise Asset & Systems Modernization','Legacy migration, IBM Maximo and industrial IoT pipelines.','We connect asset telemetry to maintenance workflows and migrate legacy systems in stages with rollback plans.']
];
const cases=[
 ['VizMedCare 360°','Hospital operations','Clinical teams worked across disconnected patient records.','Eight workspaces now follow one patient journey.'],
 ['VizPharma 360°','Pharmacy & distribution','Dispensing teams needed to manage expiry and temperature together.','Batch picking prioritizes the earliest expiry and supports 2–8°C delivery.'],
 ['VizTech Solutions','Industrial asset management','Operators needed a migration path from legacy asset systems.','The Maximo practice brings migration, cloud operations and reporting together across 12 industries.'],
 ['HISDU Punjab','Public healthcare','Provincial teams needed visibility into staffing and medicine stocks.','District and tehsil hospitals gained shared inventory and attendance reporting.']
];
export default function ExecutiveWork(){
 const [open,setOpen]=useState(null);
 return <>
 <section className="exec-wrap exec-section" id="stack"><p className="exec-label">01 / Strategy & delivery</p><h2>Three pillars of operation</h2>
 <div className="grid lg:grid-cols-3 gap-4">{pillars.map(([Icon,title,summary,body],i)=><details className="exec-panel group p-7" key={title}><summary><div className="flex justify-between text-accent mb-8"><Icon/><Plus className="group-open:rotate-45 transition-transform text-primary"/></div><h3>{title}</h3><p className="mt-3">{summary}</p></summary><p className="mt-4 pt-4 border-t">{body}</p></details>)}</div>
 <div className="flex flex-wrap gap-2 mt-6">{['Next.js','Node.js','Go','Python','Kubernetes','AWS','PostgreSQL','Kafka','.NET','SQL Server','IBM Maximo'].map(t=><span className="exec-chip" key={t}>{t}</span>)}</div></section>
 <section id="cases" className="exec-wrap exec-section"><p className="exec-label">02 / Case studies</p><h2>Flagship ventures & consulting</h2>
 <div className="grid md:grid-cols-2 gap-5 items-start">{cases.map(([name,sector,problem,outcome],i)=>{
 const c=SITE_CONTENT.bannerDesigns[i],active=open===i;
 return <article className="exec-panel overflow-hidden" key={name}><button aria-expanded={active} onClick={()=>setOpen(active?null:i)} className="block text-left w-full group"><div className="overflow-hidden"><Image className="w-full aspect-[2.4] object-cover transition-transform duration-500 group-hover:scale-105" src={c.image} alt={name+' dashboard mockup'}/></div><div className="p-6"><span className="text-accent font-mono text-xs uppercase">{sector}</span><h3 className="flex justify-between mt-2">{name}<Plus className={active?'rotate-45':''}/></h3></div></button>
 {active&&<motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="px-6 pb-6 space-y-4">{[['Business problem',problem],['Architectural solution',c.problemSolved],['Business outcome',outcome]].map(([k,v])=><div key={k}><b className="text-primary">{k}</b><p>{v}</p></div>)}<div className="flex gap-2 flex-wrap">{c.stack.map(t=><span key={t} className="exec-chip">{t}</span>)}</div></motion.div>}</article>})}</div></section></>
}