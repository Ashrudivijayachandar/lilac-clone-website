'use client';

import { useScrollDirection } from '@/hooks/useScrollDirection';
import { useAdaptiveQuality } from '@/hooks/useAdaptiveQuality';

export default function Header() {
  const { scrollDirection, isAtTop } = useScrollDirection();
  const shouldReduce = useAdaptiveQuality();

  const isVisible = scrollDirection === 'up' || isAtTop;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-[#F5F3EF] py-4 px-8 transition-transform duration-300 ease-signature ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${!shouldReduce ? 'backdrop-blur-sm' : ''}`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/" className="text-2xl font-normal text-[#3D4F3D] hover:opacity-70 transition-opacity">
          Dr. Maya Reynolds
        </a>
        
        <nav className="flex gap-8">
          <a href="/blog" className="text-[#3D4F3D] hover:opacity-70 transition-opacity">
            Blog
          </a>
          <a href="/contact" className="text-[#3D4F3D] hover:opacity-70 transition-opacity">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
