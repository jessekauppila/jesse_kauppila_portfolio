'use client';

import { CONTACT } from '@/lib/site';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="notice wrap">
      <h1 className="notice_title">The projects didn’t load</h1>
      <p>
        The content service didn’t answer. Try again, or email{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
      <button type="button" className="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
