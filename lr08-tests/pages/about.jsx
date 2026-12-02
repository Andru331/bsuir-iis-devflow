import { About } from '../src/components/Portfolio';

export function getStaticProps() {
  return { props: {
    profile: 'Разрабатываю интерфейсы для веб-сервисов и сайтов.',
    builtAt: new Date().toISOString(),
  } };
}

export default About;
