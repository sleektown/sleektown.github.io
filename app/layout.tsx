import type { Metadata } from 'next';
import './globals.css';
import './case-study.css';
import { Nav } from '@/components/Nav';
export const metadata: Metadata = { metadataBase:new URL('https://sleektown.github.io'), title:{default:'Anubhav Gupta | Backend Engineer',template:'%s | Anubhav Gupta'},description:'Anubhav Gupta is a Software Development Engineer focused on backend systems, microservices and cloud-native applications.',alternates:{canonical:'/'},openGraph:{type:'website',title:'Anubhav Gupta | Backend Engineer',description:'I build reliable systems at scale.',url:'https://sleektown.github.io/'},robots:{index:true,follow:true} };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Nav/>{children}<footer className="footer"><div className="wrap">© {new Date().getFullYear()} Anubhav Gupta · Built for the web, with care.</div></footer></body></html>}
