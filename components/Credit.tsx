import type { ImageItem } from '@/types/project';

/** Caption and attribution for a licensed photograph. */
export default function Credit({ image }: { image: ImageItem }) {
  return (
    <p className="credit">
      {image.caption}{' '}
      {image.credit && (
        <a href={image.credit.href} target="_blank" rel="noopener noreferrer">
          {image.credit.text}
        </a>
      )}
    </p>
  );
}
