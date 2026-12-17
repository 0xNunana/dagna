import Image from "next/image";

import portrait from "@/assets/portrait.png";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero page" id="top" aria-labelledby="hero-heading">
      <div className="hero-main">
        <div className="hero-topline">
          <p className="eyebrow">Brand strategy · Communications · Copywriting</p>
          <p className="location">
            {site.location.city}, {site.location.country}
          </p>
        </div>
        {/* Spaces between the block-level spans keep the heading readable as one sentence. */}
        <h1 id="hero-heading">
          <span>Communication</span> <span>is strategy</span>{" "}
          <em>made human.</em>
        </h1>
        <div className="hero-bottom">
          <p className="hero-intro">
            I’m Dagna Holdbrook, a brand communication strategist working at the
            intersection of insight, language and relationships. I help
            organisations clarify their intent, find a distinctive voice and
            connect with the people who matter.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              Explore selected work
            </a>
            <a className="link-button" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>
      <figure className="hero-portrait">
        <div className="portrait-frame">
          <Image
            src={portrait}
            alt="Portrait of Dagna Holdbrook in a burgundy blazer and ice-blue top, with her arms folded."
            placeholder="blur"
            preload
            sizes="(max-width: 700px) min(440px, calc(100vw - 36px)), (max-width: 1000px) 40vw, 455px"
          />
        </div>
        <figcaption className="portrait-caption">
          <strong>Clarity. Connection. Trust.</strong>
          <span>Communication with purpose.</span>
        </figcaption>
      </figure>
    </section>
  );
}
