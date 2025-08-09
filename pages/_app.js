/*********************************************************************************
 *  WEB422 – Assignment 6 (merged from your A5)
 *  Name: Ehsan Mahmood     Student ID: 115028227
 *********************************************************************************/

import '@/styles/globals.css';
import '@/styles/bootstrap.min.css';
import Layout from '@/components/Layout';
import { SWRConfig } from 'swr';
import { Provider } from 'jotai';
import RouteGuard from '@/components/RouteGuard';

function MyApp({ Component, pageProps }) {
  return (
    <Provider>
      <SWRConfig
        value={{
          fetcher: async (url) => {
            const res = await fetch(url);
            if (!res.ok) {
              const error = new Error('An error occurred while fetching the data.');
              try { error.info = await res.json(); } catch {}
              error.status = res.status;
              throw error;
            }
            return res.json();
          },
        }}
      >
        <RouteGuard>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </RouteGuard>
      </SWRConfig>
    </Provider>
  );
}

export default MyApp;
