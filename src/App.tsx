import type { RouteId } from './routes';
import type { Lang } from './i18n/lang';
import type { Messages } from './i18n/messages';
import { PageProvider } from './i18n/context';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Buoyage } from './pages/Buoyage';
import { BoatAndRules } from './pages/BoatAndRules';
import { CollisionAvoidance } from './pages/CollisionAvoidance';
import { LightsAndSound } from './pages/LightsAndSound';
import { Navigation } from './pages/Navigation';
import { ChartWork } from './pages/ChartWork';
import { WeatherAndSafety } from './pages/WeatherAndSafety';
import { Seamanship } from './pages/Seamanship';
import { QuizPage } from './pages/QuizPage';
import { LegalPage } from './pages/LegalPage';
import { NotFound } from './pages/NotFound';

function Page({ route }: { route: RouteId | null }) {
  switch (route) {
    case null:
      return <NotFound />;
    case 'home':
      return <Home />;
    case 'boatAndRules':
      return <BoatAndRules />;
    case 'collisionAvoidance':
      return <CollisionAvoidance />;
    case 'lightsAndSound':
      return <LightsAndSound />;
    case 'buoyage':
      return <Buoyage />;
    case 'navigation':
      return <Navigation />;
    case 'chartWork':
      return <ChartWork />;
    case 'weatherAndSafety':
      return <WeatherAndSafety />;
    case 'seamanship':
      return <Seamanship />;
    case 'quiz':
      return <QuizPage />;
    case 'imprint':
    case 'privacy':
      return <LegalPage page={route} />;
  }
}

/** No router: every page is its own prerendered HTML file, links are plain <a>. */
export function App({ lang, route, messages }: { lang: Lang; route: RouteId | null; messages: Messages }) {
  return (
    <PageProvider lang={lang} route={route} messages={messages}>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Page route={route} />
      </main>
      <Footer />
    </PageProvider>
  );
}
