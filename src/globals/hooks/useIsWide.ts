import { useEffect, useState } from 'react';

const useIsWide = (threshold = 1350): boolean => {
  const [isWide, setIsWide] = useState(() => window.innerWidth >= threshold);

  useEffect(() => {
    const check = () => setIsWide(window.innerWidth >= threshold);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [threshold]);

  return isWide;
};

export default useIsWide;
