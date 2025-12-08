import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

interface SupportButtonProps {
  hideWhenInputFocused: boolean;
  isLoading: boolean;
}

export default function SupportButton({ hideWhenInputFocused, isLoading }: SupportButtonProps) {
  const [isScrollHidden, setIsScrollHidden] = useState(false);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    let lastScrollY = 0;

    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement;

      if (target.classList.contains('overflow-y-auto') || target === document.documentElement) {
        const currentScrollY = target.scrollTop || window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 50) {
          setIsScrollHidden(true);
        } else if (currentScrollY < lastScrollY || currentScrollY <= 50) {
          setIsScrollHidden(false);
        }

        lastScrollY = currentScrollY;

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          setIsScrollHidden(false);
        }, 1500);
      }
    };

    document.addEventListener('scroll', handleScroll, true);

    return () => {
      document.removeEventListener('scroll', handleScroll, true);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const shouldHide = isScrollHidden || hideWhenInputFocused || isLoading;

  return (
    <a
      href="tg://resolve?domain=proxyearthorg"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-4 z-[1002] bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-full shadow-xl hover:shadow-2xl flex items-center gap-2 text-sm font-medium transition-all duration-300 ease-in-out ${
        shouldHide ? '-left-20' : 'left-4'
      }`}
      style={{
        transform: shouldHide ? 'translateX(-100%)' : 'translateX(0)',
      }}
      title="Contact Support"
    >
      <MessageCircle size={20} />
      <span>Support</span>
    </a>
  );
}
