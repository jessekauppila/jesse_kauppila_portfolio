'use client';

/**
 * Renders Hygraph rich text (links, lists, emphasis, embedded files).
 * Styling comes from the `.rich` rules in globals.css.
 */

import { RichText } from '@graphcms/rich-text-react-renderer';
import type { RichTextContent } from '@graphcms/rich-text-types';

export default function RichTextRenderer({
  content,
}: {
  content: RichTextContent;
}) {
  return (
    <RichText
      content={content}
      renderers={{
        a: ({ children, href, openInNewTab }) => (
          <a
            href={href || '#'}
            target={openInNewTab ? '_blank' : undefined}
            rel={openInNewTab ? 'noopener noreferrer' : undefined}
          >
            {children}
          </a>
        ),
        embed: {
          Asset: ({ url, mimeType, fileName }) => {
            if (typeof mimeType === 'string' && mimeType.startsWith('image/')) {
              return <img src={url} alt={fileName || ''} loading="lazy" />;
            }
            return (
              <p>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {mimeType === 'application/pdf'
                    ? `PDF: ${fileName || 'document'}`
                    : fileName || 'Download file'}
                </a>
              </p>
            );
          },
        },
      }}
    />
  );
}
