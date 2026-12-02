import Link from 'next/link';
import { Home } from '../src/components/Portfolio';

export function getServerSideProps() {
  return { props: {
    available: process.env.OPEN_TO_WORK !== 'false',
    renderedAt: new Date().toISOString(),
  } };
}

export default function HomePage(props) {
  return <Home {...props} Link={Link} />;
}
