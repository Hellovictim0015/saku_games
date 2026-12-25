'use client';

import { reelEmbed } from '@/lib/contact';
import { useSettings } from '../site/SettingsContext';

// Videos added from Admin > Settings. Hidden until there is at least one.
export default function Reels() {
  const list = useSettings().reels.map(reelEmbed).filter((r) => r !== null);
  if (!list.length) return null;
  return (
    <section id="videos" className="reels">
      <div className="wrap">
        <h2 className="h2">Experience Our Work</h2>
        <p className="reels-sub">A closer look at our products, plant and process.</p>
        <div className="reels-row">
          {list.map((r, i) => (
            <div key={r.src + i} className={'reel ' + r.type}>
              <iframe
                src={r.src}
                title={'Video ' + (i + 1)}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
