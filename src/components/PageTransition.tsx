'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const animate = pathname !== prevPath.current;

  useEffect(() => {
    prevPath.current = pathname;
  }, [pathname]);

  return (
    <div key={pathname} className={animate ? 'page-enter' : undefined}>
      {children}
    </div>
  );
}
