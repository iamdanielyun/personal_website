import FlipCard from "./FlipCard";
import PageTransition from "./PageTransition";

function Resume() {
  return (
    <PageTransition className="container page resume">
      {/* ---------------- Education ---------------- */}
      <section className="section">
        <div className="section__head">
          <span className="section__index">01</span>
          <h1 className="section__title">Education</h1>
        </div>

        <article className="entry">
          <div className="entry__body">
            <h2 className="entry__role">Rensselaer Polytechnic Institute</h2>
            <p className="entry__org">B.S. in Computer Science &middot; GPA: 3.6</p>
          </div>
          <p className="entry__date">Aug 2022 &ndash; Dec 2025</p>
        </article>
      </section>

      {/* ---------------- Experience ---------------- */}
      <section className="section">
        <div className="section__head">
          <span className="section__index">02</span>
          <h2 className="section__title">Experience</h2>
          <p className="section__note mono-label">Select a card for details</p>
        </div>

        <div className="cards">
          {/* Klaviyo */}
          <FlipCard
            className="card--text"
            label="Software Engineer at Klaviyo"
            front={
              <>
                <p className="card__date mono-label">Jun 2026 &ndash; Present</p>
                <h3 className="entry__role">Software Engineer</h3>
                <p className="entry__org">Klaviyo</p>
              </>
            }
            back={
              <>
                <p className="card__back-title">
                  Software Engineer &middot;{" "}
                  <a href="https://www.klaviyo.com/" target="_blank" rel="noreferrer">
                    Klaviyo
                  </a>
                </p>
                <ul className="bullets">
                  <li>
                    Built and shipped a full-stack{" "}
                    <a
                      href="https://help.klaviyo.com/hc/en-us/articles/53962448578715"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Custom HTML
                    </a>{" "}
                    form block for Klaviyo&rsquo;s signup-form builder (
                    <b>React/TypeScript, Django/Python</b>) across <b>15+</b>{" "}
                    merged PRs; led a staged <b>Statsig</b> and paid-plan
                    rollout to <b>GA</b> with zero rollbacks, reaching{" "}
                    <b>407k+</b> accounts (<b>~65.8% adoption across paid
                    accounts</b>)
                  </li>
                  <li>
                    Shipped EU Tracking Consent Collection for{" "}
                    <a
                      href="https://help.klaviyo.com/hc/en-us/articles/360026474752"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Klaviyo Signup Forms
                    </a>{" "}
                    to <b>GA</b>, giving <b>5,554</b> merchant accounts{" "}
                    (<b>~$44M ARR</b>) a path to comply with France&rsquo;s{" "}
                    <a href="https://www.cnil.fr/en" target="_blank" rel="noreferrer">
                      CNIL
                    </a>{" "}
                    and Italy&rsquo;s{" "}
                    <a
                      href="https://www.garanteprivacy.it/web/garante-privacy-en"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Garante
                    </a>{" "}
                    rulings
                  </li>
                  <li>
                    Retained a <b>~$480k ARR</b> enterprise account at risk of
                    churn by fast-tracking the consent block under limited
                    availability; gathered requirements on a customer call,
                    shipped revisions, and delivered ahead of the{" "}
                    <a href="https://www.cnil.fr/en" target="_blank" rel="noreferrer">
                      CNIL
                    </a>{" "}
                    deadline
                  </li>
                  <li>
                    Enabled secure <b>service-to-service</b> communication
                    between the Forms internal service and the Appsec service on{" "}
                    <b>Kubernetes</b> by configuring <b>egress/ingress</b> rules
                    across the two pods, allowing{" "}
                    <a
                      href="https://www.klaviyo.com/composer"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Composer
                    </a>{" "}
                    to publish forms through the <b>internal publish API</b>
                  </li>
                  <li>
                    Built an <b>asynchronous</b>, queue-driven <b>CDN</b>{" "}
                    invalidation flow: the Forms service publishes a job to a{" "}
                    <b>Messaging Queue</b>, and a consumer in the{" "}
                    <b>Django monolith (EC2)</b> purges <b>Fastly</b>, keeping
                    the onsite-modules flag in sync so forms show or hide
                    correctly on customer storefronts
                  </li>
                  <li>
                    Authored a &ldquo;Shared Context&rdquo; skill in <b>Claude</b>{" "}
                    that distills long agent transcripts into schema-validated,{" "}
                    <b>Git</b>-backed project records, allowing new agents to
                    resume work from a short summary instead of re-reading
                    history
                  </li>
                </ul>
              </>
            }
          />

          {/* Arcesium */}
          <FlipCard
            className="card--text"
            label="Software Engineer Intern at Arcesium"
            front={
              <>
                <p className="card__date mono-label">May 2025 &ndash; Aug 2025</p>
                <h3 className="entry__role">Software Engineer Intern</h3>
                <p className="entry__org">Arcesium</p>
              </>
            }
            back={
              <>
                <p className="card__back-title">
                  Software Engineer Intern &middot;{" "}
                  <a
                    href="https://www.arcesium.com/who-we-are"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Arcesium
                  </a>
                </p>
                <ul className="bullets">
                  <li>
                    Built the core backend <b>API</b> for a critical internal
                    tool using <b>Java/Kotlin</b> with a <b>microservices</b>{" "}
                    architecture, automating <b>SQL</b> updates to streamline a
                    key feature, achieving a <b>40%+</b> performance gain for{" "}
                    <b>300+</b> engineers who used the tool daily
                  </li>
                  <li>
                    Wrote <b>15+</b> unit and integration tests in <b>Kotlin</b>,
                    achieving <b>95%+</b> code coverage that handled all edge
                    cases
                  </li>
                  <li>
                    Fine-tuned <b>Claude AI</b> via <b>prompt engineering</b> to
                    auto-generate <b>React.js + TypeScript</b> UI screens for
                    internal tools, reducing manual debugging time for new API
                    integrations by <b>75%</b>
                  </li>
                  <li>
                    Authored an internal technical blog post documenting the key
                    pitfalls and optimizations of AI-generated <b>UIs</b>,
                    reaching <b>100+</b> engineers
                  </li>
                </ul>
              </>
            }
          />

        </div>
      </section>

      {/* ---------------- Technical skills ---------------- */}
      <section className="section">
        <div className="section__head">
          <span className="section__index">03</span>
          <h2 className="section__title">Technical Skills</h2>
        </div>

        <div className="skills">
          <div className="skills__row">
            <span className="skills__label">Programming Languages</span>
            <span className="skills__value">
              C, C++, Python, SQL, Java, JavaScript, HTML/CSS
            </span>
          </div>
          <div className="skills__row">
            <span className="skills__label">Frameworks</span>
            <span className="skills__value">
              Spring Boot, React.js, Express.js, Node.js, Flask, Django,
              PostgreSQL, MongoDB
            </span>
          </div>
          <div className="skills__row">
            <span className="skills__label">Dev Tools</span>
            <span className="skills__value">
              GitHub, JUnit, AWS, Postman, VS Code, Linux
            </span>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default Resume;
