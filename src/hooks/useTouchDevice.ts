import { useEffect, useState } from 'react';

export function useIsTouchOrMobile() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const check = () => {
      const coarse = window.matchMedia('(hover: none)').matches;
      const narrow = window.innerWidth < 1024;
      setIsTouch(coarse || narrow);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return isTouch;
}

