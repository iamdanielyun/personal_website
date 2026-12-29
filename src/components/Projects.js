import FlipCard from "./FlipCard";
import PageTransition from "./PageTransition";
import mySNS from "../icons/mySNS.png";
import video from "../icons/Untitled.mov";
import videoPoster from "../icons/video_poster.jpg";
import todo_app from "../icons/todo_app.png";

function Projects() {
  return (
    <PageTransition className="container page projects">
      <div className="section__head">
        <h1 className="section__title">Projects</h1>
        <p className="section__note mono-label">Select a card for details</p>
      </div>

      <div className="cards cards--projects">
        {/* ---------------- Stock Simulation ---------------- */}
        <FlipCard
          label="Stock Simulation"
          front={
            <>
              <div className="project__head">
                <span className="project__index">01</span>
                <div>
                  <h2 className="project__name">Stock Simulation</h2>
                  <p className="project__stack">
                    MongoDB &middot; Express.js &middot; React.js &middot; Node.js
                  </p>
                </div>
              </div>
              <div className="card__media">
                <img src={videoPoster} alt="Stock Simulation interface" />
              </div>
            </>
          }
          back={
            <>
              <p className="card__back-title">Stock Simulation</p>
              <ul className="bullets">
                <li>
                  Developed a <b>MERN</b> stack application that simulates the
                  stock market trading experience
                </li>
                <li>
                  Enabled users to query for <b>~100,000</b> stocks listed across
                  multiple exchanges (NASDAQ, NYSE, AMEX, etc.)
                </li>
                <li>
                  Integrated <b>real-time</b> news updates and company histories
                  to provide users with detailed market insights
                </li>
              </ul>

              <div className="card__media">
                {/* preload="none" so the recording is only fetched on play. */}
                <video controls muted playsInline preload="none" poster={videoPoster}>
                  <source src={video} type="video/mp4" />
                </video>
              </div>

              <div className="project__links">
                <a
                  className="project__link"
                  href="https://stocksimulationv2.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  View site
                </a>
                <a
                  className="project__link"
                  href="https://github.com/iamdanielyun/Stock-Simulation-V2"
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </a>
              </div>
            </>
          }
        />

        {/* ---------------- My SNS ---------------- */}
        <FlipCard
          label="My SNS"
          front={
            <>
              <div className="project__head">
                <span className="project__index">02</span>
                <div>
                  <h2 className="project__name">My SNS</h2>
                  <p className="project__stack">
                    Spring Boot &middot; React.js &middot; PostgreSQL &middot; Docker
                  </p>
                </div>
              </div>
              <div className="card__media">
                <img src={mySNS} alt="Screenshot of the My SNS social platform" />
              </div>
            </>
          }
          back={
            <>
              <p className="card__back-title">My SNS</p>
              <ul className="bullets">
                <li>
                  Created a comprehensive SNS platform that facilitates robust
                  and scalable user interactions
                </li>
                <li>
                  Enabled user-generated content creation, promoting dynamic
                  social engagement
                </li>
              </ul>

              <div className="project__links">
                <a
                  className="project__link"
                  href="https://mysns.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  View site
                </a>
                <a
                  className="project__link"
                  href="https://github.com/iamdanielyun/mySNS"
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </a>
              </div>
            </>
          }
        />

        {/* ---------------- Day Planner ---------------- */}
        <FlipCard
          label="Day Planner"
          front={
            <>
              <div className="project__head">
                <span className="project__index">03</span>
                <div>
                  <h2 className="project__name">Day Planner</h2>
                  <p className="project__stack">
                    Node.js &middot; Express.js &middot; MongoDB &middot; EJS
                  </p>
                </div>
              </div>
              <div className="card__media">
                <img src={todo_app} alt="Screenshot of the Day Planner application" />
              </div>
            </>
          }
          back={
            <>
              <p className="card__back-title">Day Planner</p>
              <ul className="bullets">
                <li>
                  Developed a backend-focused application that allows users to
                  plan out their days
                </li>
                <li>
                  Allows users to create tasks for today as well as for the
                  future
                </li>
                <li>
                  Utilized express-session to create sessions and cookies to
                  authenticate users
                </li>
                <li>
                  Explored the concept of nested collections through Mongoose
                  schemas
                </li>
                <li>Updated and retrieved data using MongoDB Atlas</li>
              </ul>

              <div className="project__links">
                <a
                  className="project__link"
                  href="https://github.com/iamdanielyun/Todo_App"
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </a>
              </div>
            </>
          }
        />
      </div>
    </PageTransition>
  );
}

export default Projects;
