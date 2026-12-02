import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { Provider } from 'react-redux';
import { createStore } from '../src/store/contact';
import { Layout } from '../src/components/Portfolio';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../src/theme.css';

export default function App({ Component, pageProps }) {
  const [store] = useState(createStore);
  const { pathname } = useRouter();
  return <Provider store={store}>
    <Head><title>DEVFLOW — портфолио</title><meta name="description" content="Учебное портфолио фриланс-разработчика DEVFLOW." /></Head>
    <Layout path={pathname} Link={Link}><Component {...pageProps} /></Layout>
  </Provider>;
}
