'use client';

import { useEffect, useRef, useState } from 'react';
import type { WebViewer } from '@rerun-io/web-viewer';
import type { Recording as RecordingItem } from '@/lib/site';

type State = 'idle' | 'loading' | 'ready' | 'failed';

/**
 * A Rerun recording the reader can play, scrub and orbit. The viewer is a
 * large WebAssembly download, so it is fetched only when asked for. It is
 * started from the click, not from an effect, so it is created exactly once.
 */
export default function Recording({ item }: { item: RecordingItem }) {
  const frame = useRef<HTMLDivElement>(null);
  const viewer = useRef<WebViewer | null>(null);
  const [state, setState] = useState<State>('idle');

  useEffect(
    () => () => {
      viewer.current?.stop();
      viewer.current = null;
    },
    []
  );

  const load = async () => {
    if (!frame.current || viewer.current) return;
    setState('loading');
    try {
      const { WebViewer } = await import('@rerun-io/web-viewer');
      const instance = new WebViewer();
      viewer.current = instance;
      await instance.start(
        new URL(item.file, window.location.origin).href,
        frame.current,
        {
          width: '100%',
          height: '100%',
          hideWelcomeScreen: true,
          analytics: 'off',
          theme: 'dark',
        }
      );
      setState('ready');
    } catch {
      viewer.current = null;
      setState('failed');
    }
  };

  return (
    <figure className="recording">
      <div className="recording_frame" data-state={state} ref={frame}>
        {state !== 'ready' && (
          <button
            type="button"
            className="recording_load"
            onClick={load}
            disabled={state === 'loading'}
          >
            <span className="recording_load-title">{item.title}</span>
            <span className="recording_load-hint" aria-live="polite">
              {state === 'loading'
                ? 'Loading the viewer…'
                : state === 'failed'
                  ? 'The viewer could not start in this browser. Try again'
                  : `Load the recording in the Rerun viewer (${item.size})`}
            </span>
          </button>
        )}
      </div>
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}
