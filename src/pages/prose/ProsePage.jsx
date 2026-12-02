import { Link } from 'react-router-dom'
import FlowButton from '../../components/FlowButton/FlowButton'
import { DIAGRAMS } from './Diagrams'
import './ProsePage.css'

function Block({ block }) {
  if (block.kind === 'diagram') {
    const Diagram = DIAGRAMS[block.diagram]
    if (!Diagram) return null
    return (
      <figure className="prose-page__diagram">
        <Diagram />
        {block.caption && (
          <figcaption className="prose-page__caption prose-page__caption--inline">{block.caption}</figcaption>
        )}
      </figure>
    )
  }
  if (block.kind === 'image') {
    return (
      <figure className="prose-page__image">
        <img src={block.src} alt={block.alt || ''} loading="lazy" />
        {block.caption && (
          <figcaption className="prose-page__caption prose-page__caption--inline">{block.caption}</figcaption>
        )}
      </figure>
    )
  }
  if (block.kind === 'table') {
    return (
      <div className="prose-page__table-wrap">
        <table className="prose-page__table">
          <thead>
            <tr>
              {block.head.map((h, k) => (
                <th key={k}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, k) => (
              <tr key={k}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {block.caption && (
          <p className="prose-page__caption prose-page__caption--inline">{block.caption}</p>
        )}
      </div>
    )
  }
  if (block.kind === 'bullets') {
    return (
      <ul className="prose-page__bullets">
        {block.items.map((item, k) => (
          <li key={k}>{item}</li>
        ))}
      </ul>
    )
  }
  if (block.kind === 'callout') {
    return (
      <aside className="prose-page__callout">
        <p className="prose-page__callout-text">
          {block.text}{' '}
          <Link to={block.to} className="prose-page__pricing-link">{block.cta}</Link>
        </p>
      </aside>
    )
  }
  if (block.kind === 'caption') {
    return <p className="prose-page__caption prose-page__caption--inline">{block.text}</p>
  }
  return <p className="prose-page__p">{block.text}</p>
}

export default function ProsePage({ kicker, title, meta, intro = [], sections = [], related = [] }) {
  return (
    <div className="prose-page">
      <div className="prose-page__inner">
        <span className="prose-page__eyebrow">{kicker}</span>
        <h1 className="prose-page__title">{title}</h1>
        {meta && <p className="prose-page__meta">{meta}</p>}
        {intro.map((p, i) => (
          <p key={i} className="prose-page__intro">{p}</p>
        ))}
        {sections.map((s, i) => (
          <section key={i} className="prose-page__section">
            {s.heading && <h2 className="prose-page__h2">{s.heading}</h2>}
            {(s.blocks || []).map((b, j) => (
              <Block key={j} block={b} />
            ))}
          </section>
        ))}
        {related.length > 0 && (
          <section className="prose-page__related">
            <h2 className="prose-page__related-heading">Keep reading</h2>
            <ul className="prose-page__related-list">
              {related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="prose-page__pricing-link">{r.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="prose-page__cta">
          <FlowButton text="Start a Pilot" variant="black" />
          <Link to="/pricing" className="prose-page__pricing-link">See Alterity voice AI pricing</Link>
        </div>
      </div>
    </div>
  )
}
