import type { RouteId } from './routes';
import type { BuiltLang } from './i18n/dictionaries';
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
import { ComingSoon } from './pages/ComingSoon';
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
    default:
      return <ComingSoon route={route} />;
  }
}

/** No router: every page is its own prerendered HTML file, links are plain <a>. */
export function App({ lang, route }: { lang: BuiltLang; route: RouteId | null }) {
  return (
    <PageProvider lang={lang} route={route}>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Page route={route} />
      </main>
      <Footer />
    </PageProvider>
  );
}
