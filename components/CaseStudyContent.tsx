import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project } from '@/data/site';

export function CaseStudyContent({ project }: { project: Project }) {
  return <main className="wrap">
    <header className="caseHero">
      <Link href="/projects/" className="muted"><ArrowLeft size={16} style={{ display: 'inline' }} /> All projects</Link>
      <div style={{ marginTop: 36 }} className="eyebrow">{project.eyebrow} · Case study</div>
      <h1 className="heading">{project.title}</h1>
      <p className="prose" style={{ maxWidth: 790 }}>{project.summary}</p>
      <div className="pills">{project.stack.map(item => <span className="pill" key={item}>{item}</span>)}</div>
    </header>
    <div className="caseBody">
      <div className="grid2">
        <section className="card pad"><h2>Overview</h2><p className="prose">{project.overview}</p></section>
        <section className="card pad"><h2>Problem</h2><p className="prose">{project.problem}</p></section>
      </div>

      {project.sections && <section className="section" aria-labelledby="explore-workflows">
        <span className="eyebrow">Explore the workflows</span>
        <h2 id="explore-workflows" className="heading">Choose what to explore.</h2>
        <p className="prose">Five connected responsibilities, each with its own engineering challenge and outcome.</p>
        <nav className="topicNav" aria-label="Workflow sections">{project.sections.map((section, index) =>
          <a className="card linkcard topicCard" href={`#${section.id}`} key={section.id}>
            <span className="eyebrow">0{index + 1}</span>
            <strong>{section.title}</strong>
            <span className="muted">{section.summary}</span>
            <span className="topicArrow">Read section <ArrowRight size={16} /></span>
          </a>)}</nav>
      </section>}

      <section className="section" aria-labelledby="architecture-heading">
        <span className="eyebrow">Conceptual architecture</span>
        <h2 id="architecture-heading" style={{ fontSize: 34, letterSpacing: '-.04em' }}>How the pieces connect</h2>
        <div className="flow" role="img" aria-label={`Conceptual flow: ${project.flow.join(' to ')}`}>
          {project.flow.map((item, index) => <div key={item} style={{ display: 'contents' }}><div className="flowNode">{item}</div>{index < project.flow.length - 1 && <ArrowRight className="flowArrow" aria-hidden="true" />}</div>)}
        </div>
        <p className="muted">Illustrative workflow only. It does not show internal architecture or data.</p>
      </section>

      {project.sections?.map((section, index) => <section className="workflowDetail card" id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
        <div className="workflowHeading"><span className="eyebrow">Workflow 0{index + 1}</span><h2 id={`${section.id}-heading`}>{section.title}</h2><p className="prose">{section.summary}</p></div>
        <div className="workflowGrid">
          <div><h3>Challenge</h3><p>{section.challenge}</p></div>
          <div><h3>How it works</h3><p>{section.workflow}</p></div>
          <div><h3>My ownership</h3><p>{section.ownership}</p></div>
          <div><h3>Impact</h3><p>{section.impact}</p></div>
        </div>
        <a className="backTop" href="#explore-workflows">Back to workflows ↑</a>
      </section>)}

      <div className="grid2" style={{ marginTop: 24 }}>
        <section className="card pad"><h2>Engineering approach</h2><p className="prose">{project.approach}</p></section>
        <section className="card pad"><h2>My contributions</h2><ul className="prose">{project.contributions.map(item => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <section className="card pad" style={{ marginTop: 18 }}><h2>Outcome & impact</h2><p className="prose">{project.outcome}</p></section>
      <div style={{ marginTop: 36 }}><Link className="btn btn-ghost" href="/projects/">More projects <ArrowRight size={18} /></Link></div>
    </div>
  </main>;
}
