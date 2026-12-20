import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
import { projects } from '@/data/site';
export default function sitemap():MetadataRoute.Sitemap{return ['','projects/',...projects.map(p=>'projects/'+p.slug+'/')].map(path=>({url:'https://sleektown.github.io/'+path,lastModified:new Date()}))}
