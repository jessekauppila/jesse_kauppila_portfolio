import Link from 'next/link';
import { CONTACT } from '@/lib/site';

/**
 * Name, one-line descriptor and plain text nav. On the home page the name
 * is the page's h1; on project pages it is a link back home.
 */
export default function SiteHeader({ home = false }: { home?: boolean }) {
  const Name = home ? 'h1' : 'p';
  return (
    <header className="site-head wrap">
      <div className="ident">
        <Name className="ident_name" translate="no">
          <Link href="/">Jesse Kauppila</Link>
        </Name>
        <p className="ident_role">
          I make one-of-a-kind machines work: robots for sculpture and
          aircraft, controls for AI data centers, and machines that sense,
          score and learn.
        </p>
      </div>
      <nav className="site-nav" aria-label="Primary">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <a href={`mailto:${CONTACT.email}`}>Email</a>
        <a href={CONTACT.art} target="_blank" rel="noopener noreferrer">
          Art
        </a>
        <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
