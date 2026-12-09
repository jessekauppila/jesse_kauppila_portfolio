'use client';

import { useState, useRef, useEffect } from 'react';

export default function ContactDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <li
      className="nav_menu-list-item"
      ref={dropdownRef}
      style={{ position: 'relative' }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="nav_link on-accent-primary w-inline-block contact-toggle"
        aria-expanded={isOpen}
        aria-controls="contact-panel"
      >
        <div>Contact</div>
      </button>
      {isOpen && (
        <div id="contact-panel" className="contact-panel">
          <span>Bellingham, WA</span>
          <a href="tel:+15108669737">510-866-9737</a>
          <a href="mailto:jessekauppila@gmail.com">
            jessekauppila@gmail.com
          </a>
          <a
            href="https://github.com/jessekauppila"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/jessekauppila
          </a>
          <a
            href="https://linkedin.com/in/jessekauppila"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/jessekauppila
          </a>
        </div>
      )}
    </li>
  );
}
