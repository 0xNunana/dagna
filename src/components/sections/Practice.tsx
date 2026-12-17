import { method, practices } from "@/lib/content";
import { Eyebrow } from "../Eyebrow";

export function Practice() {
  return (
    <section className="practice-section" id="practice" aria-labelledby="practice-heading">
      <div className="page section">
        <div className="section-heading practice-heading">
          <div>
            <Eyebrow>The practice</Eyebrow>
            <h2 id="practice-heading">
              My work connects the strategic foundation behind a message, the
              words people connect with, and the relationships that turn
              communication into <em>trust.</em>
            </h2>
          </div>
        </div>

        <ul className="practice-list">
          {practices.map((p) => (
            <li key={p.title}>
              <h3 className="practice-name">{p.title}</h3>
              <p className="practice-body">{p.body}</p>
              <p className="practice-result">{p.result}</p>
            </li>
          ))}
        </ul>

        <div className="method">
          <div>
            <Eyebrow dot={false}>How I work</Eyebrow>
            <h3>
              Start with people. <br />
              End with clarity.
            </h3>
          </div>
          <ol>
            {method.map((m) => (
              <li key={m.step}>
                <span>{m.step}</span>
                <p>{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
