import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/site';
import { ProjectIcon } from '@/components/ProjectIcon';
export const metadata:Metadata={title:'Engineering Projects',description:'Backend engineering case studies by Anubhav Gupta.',alternates:{canonical:'/projects/'}};
export default function ProjectsPage(){return <main className="wrap section"><span className="eyebrow">Engineering projects</span><h1 className="heading">Selected work</h1><p className="prose">Conceptual case studies draw from professional work and omit private implementation details.</p><div className="grid3" style={{marginTop:40}}>{projects.map(p=><Link key={p.slug} className="card linkcard pad projectCard" href={'/projects/'+p.slug+'/'}><div className="projectCardTop"><span className="eyebrow">{p.eyebrow}</span><ProjectIcon slug={p.slug}/></div><h2 style={{fontSize:27}}>{p.title}</h2><p>{p.summary}</p><span className="bottom">Read case study <ArrowRight size={16} style={{display:'inline'}}/></span></Link>)}</div></main>}
