import {useState} from 'react';
import {motion} from 'framer-motion';
const phases=[
 ['Strategic Audit & Bottleneck Discovery','Interview stakeholders, trace critical workflows and measure the cost of delays. Agree on a baseline and the outcomes that justify investment.'],
 ['Architectural Blueprint & Technical Roadmap','Compare build and buy options. Define system boundaries, security controls, delivery milestones and the budget for each release.'],
 ['High-Velocity Engineering & Scalable Deployment','Ship in small releases with automated tests, load checks and rollback plans. Measure production performance against the agreed baseline.'],
 ['Governance, Team Enablement & Enterprise Handover','Train operational teams, transfer runbooks and assign ownership for service levels, costs and future releases.']
];
const achievements=[['100+','Enterprise Systems Shipped'],['50+','Multi-Disciplinary Engineers Directed'],['100%','On-Budget Production Deliveries'],['94%','Client Retention Rate']];
export default function ExecutiveRoadmap(){
 const [phase,setPhase]=useState(0);
 return <><section id="blueprint" className="exec-wrap exec-section"><p className="exec-label">03 / Engagement model</p><h2>Executive consulting blueprint</h2>
 <div className="grid grid-cols-2 md:grid-cols-4">{phases.map(([title],i)=><button key={title} aria-pressed={phase===i} onClick={()=>setPhase(i)} className={`text-left border-t-2 p-4 sm:p-6 font-semibold text-sm sm:text-base flex flex-col gap-4 ${phase===i?'bg-primary/10 border-primary':'hover:bg-card border-border'}`}><span className="text-primary font-mono">0{i+1}</span>{title}</button>)}</div>
 <motion.p key={phase} initial={{opacity:.3}} animate={{opacity:1}} className="p-7 bg-card rounded-b-2xl text-muted-foreground leading-relaxed">{phases[phase][1]}</motion.p></section>
 <section id="roi" className="exec-wrap exec-section"><p className="exec-label">04 / Enterprise ROI</p><h2>Leadership in numbers</h2><div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{achievements.map(([value,label])=><div className="exec-panel p-4 sm:p-7" key={label}><b className="font-display text-4xl sm:text-5xl text-primary">{value}</b><p className="mt-3">{label}</p></div>)}</div></section></>
}