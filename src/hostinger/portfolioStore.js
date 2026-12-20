import {useState,useEffect} from 'react';
import {INITIAL_PROFILE,INITIAL_SKILLS,INITIAL_SERVICES,INITIAL_PROJECTS,computeProfileAudit} from '@/data/initialPortfolioData';
const initial=INITIAL_SKILLS.map((item,i)=>({...item,id:`skill-${i}`}));
const key='vizpro-local-skills-v1';
export function usePortfolioData(){
 const [skills,setSkills]=useState(initial);
 useEffect(()=>{const saved=localStorage.getItem(key);if(saved)setSkills(JSON.parse(saved))},[]);
 function save(next){localStorage.setItem(key,JSON.stringify(next));setSkills(next)}
 return {profile:INITIAL_PROFILE,skills,projects:INITIAL_PROJECTS,services:INITIAL_SERVICES,
 audit:computeProfileAudit(INITIAL_PROFILE,skills,INITIAL_PROJECTS,INITIAL_SERVICES),
 addSkill:skill=>save([...skills,{...skill,id:crypto.randomUUID()}]),
 deleteSkill:id=>save(skills.filter(item=>item.id!==id))};
}