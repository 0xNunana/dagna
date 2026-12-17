import { caseStudies, type CaseStudy } from "@/lib/content";
import { Eyebrow } from "../Eyebrow";

const shapes: Record<CaseStudy["variant"], [string, string]> = {
  coca: ["orbit orbit1", "orbit orbit2"],
  discova: ["path-shape s1", "path-shape s2"],
  lododo: ["fold f1", "fold f2"],
  bedazzled: ["jewel j1", "jewel j2"],
};

function CaseCard({ study }: { study: CaseStudy }) {
  const headingId = `${study.id}-title`;

  return (
    <article className="case-card" aria-labelledby={headingId}>
      <div className={`case-art ${study.variant}`} aria-hidden="true">
        <span className="case-art-meta">{study.art.meta}</span>
        <div className="case-art-type">
          {study.art.line1}
          <br />
          <em>{study.art.line2}</em>
        </div>
        {shapes[study.variant].map((cls) => (
          <div key={cls} className={cls} />
        ))}
        <span className="case-art-footer">{study.art.footer}</span>
      </div>
      <div className="case-body">
        <div className="case-top">
          <span className="case-type">{study.type}</span>
          <span className="case-medium">{study.medium}</span>
        </div>
        <h3 id={headingId}>{study.title}</h3>
        <p>{study.summary}</p>
        <details>
          <summary>
            <span>
              Read project context
              <span className="visually-hidden">: {study.title}</span>
            </span>
            <span className="summary-icon" aria-hidden="true" />
          </summary>
          <div className="detail-content">
            {study.details.map((d) => (
              <div key={d.heading}>
                <h4>{d.heading}</h4>
                <p>{d.body}</p>
              </div>
            ))}
            {study.note ? <p className="detail-note">{study.note}</p> : null}
          </div>
        </details>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="section page work" id="work" aria-labelledby="work-heading">
      <div className="section-heading">
        <div>
          <Eyebrow>Selected work</Eyebrow>
          <h2 id="work-heading">
            A point of view, <br />
            <em>put to work.</em>
          </h2>
        </div>
        <p>
          Across research, culture and brand development, I look for the
          connection between the problem, the people and the language that
          brings them together.
        </p>
      </div>
      <div className="work-grid">
        {caseStudies.map((study) => (
          <CaseCard key={study.id} study={study} />
        ))}
      </div>
      <p className="work-note">
        Project graphics are editorial interpretations, not original client or
        campaign assets. Further project details are available on request.
      </p>
    </section>
  );
}
