import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer.jsx';
import {Header} from './components/Header.jsx';
import {COLLECTIONS} from './data/loader.js';
import {AboutPage} from './pages/AboutPage.jsx';
import {CodeGaragePage} from './pages/CodeGaragePage.jsx';
import {HomePage} from './pages/HomePage.jsx';
import {MyDiaryPage} from './pages/MyDiaryPage.jsx';
import {NotesPage} from './pages/NotesPage.jsx';
import {PostPage} from './pages/PostPage.jsx';
import {ProjectsPage} from './pages/ProjectsPage.jsx';

const ROUTE_TITLES = {
  home: 'Rishikesh Samant',
  about: 'About — Rishikesh Samant',
  projects: 'Projects — Rishikesh Samant',
  'code-garage': 'Code Garage — Rishikesh Samant',
  'my-diary': 'My Diary — Rishikesh Samant',
  notes: 'Notes — Rishikesh Samant',
};

const VALID_ROUTES = [
  'home',
  'about',
  'projects',
  'code-garage',
  'my-diary',
  'notes',
];

function parseHashRoute() {
  const cleaned = window.location.hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return {route: 'home', slug: null};

  const parts = cleaned.split('/').filter(Boolean);
  const section = parts[0].toLowerCase();
  const slug = parts[1] ? decodeURIComponent(parts[1]) : null;

  if (VALID_ROUTES.includes(section)) {
    return {
      route: section,
      slug: COLLECTIONS[section] ? slug : null,
    };
  }
  return {route: 'home', slug: null};
}

export default function App() {
  const [location, setLocation] = useState(() =>
    typeof window !== 'undefined'
      ? parseHashRoute()
      : {route: 'home', slug: null},
  );

  useEffect(() => {
    const handleHashChange = () => {
      setLocation(parseHashRoute());
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (location.slug && COLLECTIONS[location.route]) {
      const post = COLLECTIONS[location.route].items.find(
        (item) => item.slug === location.slug,
      );
      if (post) {
        document.title = `${post.title} — Rishikesh Samant`;
        return;
      }
    }
    document.title = ROUTE_TITLES[location.route] || ROUTE_TITLES.home;
  }, [location]);

  const handleNavigate = useCallback((route, slug = null) => {
    const nextHash =
      route === 'home'
        ? '#/'
        : slug
          ? `#/${route}/${encodeURIComponent(slug)}`
          : `#/${route}`;

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setLocation({route, slug});
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const activeCollection = location.slug ? COLLECTIONS[location.route] : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Header activeRoute={location.route} onNavigate={handleNavigate} />

      <main className="flex-1 w-full">
        {activeCollection ? (
          <PostPage
            collection={activeCollection}
            slug={location.slug}
            onNavigate={handleNavigate}
          />
        ) : (
          <>
            {location.route === 'home' && (
              <HomePage onNavigate={handleNavigate} />
            )}
            {location.route === 'about' && <AboutPage />}
            {location.route === 'projects' && (
              <ProjectsPage onNavigate={handleNavigate} />
            )}
            {location.route === 'code-garage' && (
              <CodeGaragePage onNavigate={handleNavigate} />
            )}
            {location.route === 'my-diary' && (
              <MyDiaryPage onNavigate={handleNavigate} />
            )}
            {location.route === 'notes' && (
              <NotesPage onNavigate={handleNavigate} />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
