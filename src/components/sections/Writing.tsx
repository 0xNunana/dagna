import { site } from "@/lib/site";
import { Eyebrow } from "../Eyebrow";
import { ExternalLink } from "../ExternalLink";

export function Writing() {
  return (
    <section className="writing-section" aria-labelledby="writing-heading">
      <div className="page writing-inner">
        <div className="writing-visual" aria-hidden="true">
          <span className="writing-visual-top">Elsbeth Dawson</span>
          <div className="writing-mark">e.</div>
          <span className="writing-visual-bottom">Poetry &amp; other honest things</span>
        </div>
        <div className="writing-copy">
          <Eyebrow>Independent writing</Eyebrow>
          <h2 id="writing-heading">
            The work <br />
            <em>between briefs.</em>
          </h2>
          <blockquote className="quote">
            <p>
              “A little archive of feelings, fleeting thoughts and beautifully
              inconvenient truths.”
            </p>
          </blockquote>
          <p>
            Writing as Elsbeth Dawson, I explore poetry and small, honest
            observations about being human. It is my space for experimentation
            with rhythm, image and emotional precision — a practice that also
            sharpens the way I write for brands.
          </p>
          <ExternalLink href={site.links.elsbeth} className="button secondary">
            Visit Elsbeth
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
