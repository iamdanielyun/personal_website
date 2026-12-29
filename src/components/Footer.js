import { IconFacebook, IconGitHub, IconLinkedIn } from "./Icons";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daniel-yun-a5b4a9249/",
    Icon: IconLinkedIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/iamdanielyun",
    Icon: IconGitHub,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/daniel.yun.351756",
    Icon: IconFacebook,
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__contact">
          <span className="footer__label">Contact</span>
          <a href="mailto:dsy3712@gmail.com">dsy3712@gmail.com</a>
        </div>

        <ul className="footer__social">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>

        <p className="footer__copy">&copy; {new Date().getFullYear()} Daniel Yun</p>
      </div>
    </footer>
  );
}

export default Footer;
