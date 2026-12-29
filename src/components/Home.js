import { Link } from "react-router-dom";
import PageTransition from "./PageTransition";
import { IconSmile } from "./Icons";
import profile_image from "../icons/profile_image.jpg";

function Home() {
  return (
    <PageTransition className="container page home">
      <figure className="home__portrait">
        <img src={profile_image} alt="Daniel Yun" />
      </figure>

      <div className="home__text">
        <p className="mono-label home__eyebrow">Computer Science — RPI</p>
        <h1 className="home__greeting">HELLO!</h1>

        <div className="home__intro">
          <p>
            I am an undergraduate student studying computer science at{" "}
            <a href="https://www.rpi.edu/" target="_blank" rel="noreferrer">
              Rensselaer Polytechnic Institute
            </a>{" "}
            (RPI). I love learning new technologies and skills (not necessarily
            tech-related) and trying new things. Feel free to check out my{" "}
            <Link to="/projects">projects</Link>!
          </p>

          <p>
            When I'm not at my desk studying, you'll likely find me at the gym,
            eating (I love food) or spending time with friends. I've also
            started cooking my own meals &mdash; please{" "}
            <a href="mailto:dsy3712@gmail.com">reach out</a> if you know any
            good recipes!
          </p>

          <p className="home__welcome">
            <strong>Welcome</strong>
            <IconSmile />
          </p>
        </div>
      </div>
    </PageTransition>
  );
}

export default Home;
