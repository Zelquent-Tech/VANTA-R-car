'use client';
import { useEffect, useRef } from 'react';
import markup from '@/lib/explore-markup';
import images from '@/lib/explore-data';
import { start } from '@/lib/explore';

export default function Explore() {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    start(images);
  }, []);
  return <div className="explore-page" dangerouslySetInnerHTML={{ __html: markup }} />;
}
