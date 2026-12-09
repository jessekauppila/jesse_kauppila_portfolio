import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="notice wrap">
        <h1 className="notice_title">That page isn’t here</h1>
        <p>
          The project may have been renamed or removed.{' '}
          <Link href="/#work">See all work</Link>.
        </p>
      </main>
    </>
  );
}
