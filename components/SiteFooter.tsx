import { CONTACT } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="site-foot wrap">
      <ul className="contact-list" role="list">
        <li>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </li>
        <li>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
        </li>
        <li>
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={CONTACT.art} target="_blank" rel="noopener noreferrer">
            jessekauppila.art
          </a>
        </li>
        <li>{CONTACT.location}</li>
      </ul>
      <p className="site-foot_legal">
        © {new Date().getFullYear()} Jesse Kauppila
      </p>
    </footer>
  );
}
