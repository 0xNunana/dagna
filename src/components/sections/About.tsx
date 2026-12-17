import { courses, education } from "@/lib/content";
import { site } from "@/lib/site";
import { Eyebrow } from "../Eyebrow";

export function About() {
  return (
    <section className="section page about" id="about" aria-labelledby="about-heading">
      <div className="about-main">
        <div className="about-side">
          <Eyebrow>About Dagna</Eyebrow>
          <h2 id="about-heading">
            A strategist’s curiosity. <br />A writer’s <em>instinct.</em>
          </h2>
          <p className="signature">
            {site.name}
            <i aria-hidden="true" />
          </p>
          <p className="small-caption">
            Based in {site.location.city}, {site.location.country}
          </p>
        </div>
        <div className="about-copy">
          <p className="large-copy">
            My path to brand and communication strategy began with a fascination
            for people: what they believe, how they behave, and the stories that
            make them feel understood.
          </p>
          <p>
            Studying Theatre Arts and Political Science gave me two
            complementary lenses: the craft of expression and the systems that
            shape how people think and act. Working across cultural projects,
            customer relationships and executive support brought those ideas
            into practice. I learned to listen closely, communicate with care
            and make good ideas operational.
          </p>
          <p>
            I’m building on that foundation through a master’s in Brands &amp;
            Communications Management at the University of Professional Studies,
            Accra. I bring a multidisciplinary perspective to brand strategy,
            copy and communications — grounded in people, strengthened by
            research and expressed through thoughtful language.
          </p>
          <div className="direction">
            <h3>Where I’m headed</h3>
            <p>
              My ambition is to build a hybrid practice across brand strategy,
              copywriting and communications: connecting audience insight and
              positioning to distinctive language and meaningful relationships.
              I’m also exploring how emerging technologies are changing the way
              organisations tell their stories.
            </p>
          </div>
        </div>
      </div>

      <div className="credentials">
        <div>
          <h3>Education</h3>
          <ul className="credential-list">
            {education.map((e) => (
              <li className="credential" key={e.qualification}>
                <span>
                  <span aria-hidden="true">{e.period}</span>
                  <span className="visually-hidden">{e.periodLabel}</span>
                </span>
                <div>
                  <strong>{e.qualification}</strong>
                  <p>{e.institution}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Continuing development</h3>
          <ul className="credentials-list">
            {courses.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <span>{c.provider}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
