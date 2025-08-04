import { useEffect } from 'react';

export default function usePerfLogger(label = 'component') {
  useEffect(() => {
    console.time(`${label}-mount`);
    return () => {
      console.timeEnd(`${label}-mount`);
    };
  }, [label]);

  const log = {
    time: (tag) => console.time(`${label}-${tag}`),
    timeEnd: (tag) => console.timeEnd(`${label}-${tag}`),
  };

  return log;
}
