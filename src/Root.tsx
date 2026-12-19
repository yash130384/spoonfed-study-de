import { useEffect, useRef, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App';

export function Root() {
  const [needRefresh, setNeedRefresh] = useState(false);
  const updateFnRef = useRef<(() => Promise<void>) | null>(null);

  useEffect(() => {
    const updateSW = registerSW({
      onNeedRefresh() {
        updateFnRef.current = () => updateSW(true);
        setNeedRefresh(true);
      },
    });
    updateFnRef.current = () => updateSW(true);
  }, []);

  return (
    <App
      needRefresh={needRefresh}
      onUpdateApp={() => {
        if (updateFnRef.current) void updateFnRef.current();
      }}
    />
  );
}
