/**
 * Contact links shown in the hero and the footer, so contact is never
 * more than one screen away.
 */
export default function ContactLinks({
  showLocation = false,
}: {
  showLocation?: boolean;
}) {
  return (
    <ul className="contact-links" role="list">
      <li>
        <a href="mailto:jessekauppila@gmail.com">
          jessekauppila@gmail.com
        </a>
      </li>
      <li>
        <a href="tel:+15108669737">510-866-9737</a>
      </li>
      <li>
        <a
          href="https://github.com/jessekauppila"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </li>
      <li>
        <a
          href="https://linkedin.com/in/jessekauppila"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </li>
      {showLocation && <li>Bellingham, WA</li>}
    </ul>
  );
}
