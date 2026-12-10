'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

type MediaLoopProps = {
  images: string[];
  video?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  interval?: number;
  indicator?: boolean;
};

/**
 * 親要素いっぱいに広がるメディア枠。
 * - video があれば無音でループ再生する
 * - 画像が2枚以上あれば、ゆっくり拡大しながら自動で切り替える
 * 親要素に relative と高さ（aspect-ratio など）を指定して使う。
 */
export default function MediaLoop({ images, video, alt, sizes, priority, interval = 4200, indicator = true }: MediaLoopProps) {
  const [current, setCurrent] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (video || count < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % count), interval);
    return () => clearInterval(timer);
  }, [video, count, interval]);

  if (video) {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={video}
        poster={images[0]}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt}
      />
    );
  }

  return (
    <>
      {images.map((src, index) => {
        const active = index === current;
        return (
          <Image
            key={src}
            src={src}
            alt={index === 0 ? alt : ''}
            fill
            sizes={sizes}
            priority={priority && index === 0}
            className={`object-cover transition-[opacity,scale] ease-out ${
              active ? 'opacity-100 duration-[1200ms,6000ms]' : 'opacity-0 duration-[1200ms]'
            } ${count > 1 && active ? 'scale-105' : 'scale-100'}`}
          />
        );
      })}
      {indicator && count > 1 && (
        <div className="absolute bottom-3 right-3 flex gap-1.5" aria-hidden>
          {images.map((src, index) => (
            <span
              key={src}
              className={`size-2 rounded-full transition-colors duration-500 ${
                index === current ? 'bg-white' : 'bg-white/45'
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}
