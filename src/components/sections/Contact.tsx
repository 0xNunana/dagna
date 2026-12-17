import { site } from "@/lib/site";
import { Eyebrow } from "../Eyebrow";
import { ExternalLink } from "../ExternalLink";

export function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="page contact-inner">
        <div>
          <Eyebrow>Let’s connect</Eyebrow>
          <h2 id="contact-heading">
            Let’s make the <br />
            message <em>worth hearing.</em>
          </h2>
          <p>
            Open to opportunities and collaborations across brand strategy,
            communications, copywriting and creative projects.
          </p>
        </div>
        <ul className="contact-links">
          <li>
            <a className="button contact-button" href={`mailto:${site.email}`}>
              Email Dagna
            </a>
          </li>
          <li>
            <a className="contact-text" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <ExternalLink className="contact-text" href={site.links.linkedin}>
              LinkedIn
            </ExternalLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
