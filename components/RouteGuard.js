import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { getToken } from '@/lib/authenticate';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '@/store';
import { getFavourites, getHistory } from '@/lib/userData';

const PUBLIC_PATHS = ['/', '/login', '/register']; 

export default function RouteGuard({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  const [, setFav] = useAtom(favouritesAtom);
  const [, setHist] = useAtom(searchHistoryAtom);

  const hydratedOnce = useRef(false);

  useEffect(() => {
    const authCheck = async (url) => {
      const path = url.split('?')[0];
      const token = getToken(); // raw token string

      if (!token && !PUBLIC_PATHS.includes(path)) {
        setAuthorized(false);
        router.push('/login');
        return;
      }

      setAuthorized(true);

      // pull favourites/history once after login
      if (token && !hydratedOnce.current) {
        try {
          setFav(await getFavourites());
          setHist(await getHistory());
        } catch {
          // ignore; API might be temporarily unreachable
        }
        hydratedOnce.current = true;
      }
    };

  
    authCheck(router.asPath);

    const hide = () => setAuthorized(false);
    router.events.on('routeChangeStart', hide);
    router.events.on('routeChangeComplete', authCheck);

    return () => {
      router.events.off('routeChangeStart', hide);
      router.events.off('routeChangeComplete', authCheck);
    };
  }, [router.events, router.asPath, setFav, setHist]);

  return authorized ? children : null;
}
