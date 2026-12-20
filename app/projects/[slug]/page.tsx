import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyContent } from '@/components/CaseStudyContent';
import { projects } from '@/data/site';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projects.find(p=>p.slug===slug);return p?{title:p.title,description:p.summary,alternates:{canonical:'/projects/'+slug+'/'}}:{}}
export default async function CaseStudy({params}:Props){const {slug}=await params;const project=projects.find(item=>item.slug===slug);if(!project)notFound();return <CaseStudyContent project={project}/>}


