import React from 'react';

interface MarqueeTrackProps<T> {
  items: T[];
  repeatInGroup?: number;
  durationSeconds?: number;
  ariaLabel: string;
  renderItem: (item: T, key: string) => React.ReactNode;
}

export function MarqueeTrack<T>({
  items,
  repeatInGroup = 2,
  durationSeconds = 36,
  ariaLabel,
  renderItem,
}: MarqueeTrackProps<T>) {
  const repeatedGroup = Array.from({ length: repeatInGroup }, (_, repeatIdx) =>
    items.map((item, itemIdx) => ({
      item,
      key: `g1-${repeatIdx}-${itemIdx}`,
    }))
  ).flat();

  return (
    <div
      className="marquee-wrapper"
      role="region"
      aria-label={ariaLabel}
      style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
    >
      <div className="marquee-track">
        <div className="marquee-group">
          {repeatedGroup.map(({ item, key }) => renderItem(item, key))}
        </div>

        <div className="marquee-group marquee-group-duplicate" aria-hidden="true">
          {repeatedGroup.map(({ item, key }) => renderItem(item, `dup-${key}`))}
        </div>
      </div>
    </div>
  );
}
