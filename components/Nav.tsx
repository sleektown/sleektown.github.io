'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { label: 'Home', href: '/#home', id: 'home' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'Experience', href: '/#experience', id: 'experience' },
  { label: 'Projects', href: '/#projects', id: 'projects' },
  { label: 'Tech Stack', href: '/#stack', id: 'stack' },
  { label: 'AI Lab', href: '/#ai-lab', id: 'ai-lab' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
] as const;

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const update = () => {
      if (pathname !== '/') { setActive('projects'); return; }
      let current = 'home';
      for (const id of ['home', 'about', 'experience', 'projects', 'stack', 'ai-lab', 'resume', 'contact']) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 160) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) current = 'contact';
      setActive(current);
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('hashchange', update); };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [open]);

  return <header className="nav"><div className="wrap navInner">
    <Link className="brand" href="/#home" aria-label="Anubhav Gupta home">AG<span>.</span></Link>
    <button className="menuButton" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="main-navigation" aria-label="Main navigation" className={'navlinks ' + (open ? 'open' : '')}>
      {links.map(({ label, href, id }) => <Link key={id} className={active === id ? 'active' : undefined} aria-current={active === id ? 'location' : undefined} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="btn btn-primary" aria-current={active === 'resume' ? 'location' : undefined} href="/#resume" onClick={() => setOpen(false)}>Resume</Link>
    </nav>
  </div></header>;
}
