import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Issuers } from './pages/Issuers';
import { Investors } from './pages/Investors';
import { Assets } from './pages/Assets';
import { About } from './pages/About';
import { Insights } from './pages/Insights';

// ScrollToTop component handles scroll position on route changes
const ScrollToTop = () => {
    const { pathname } = React.useMemo(() => new URL(window.location.href), [window.location.href]);
    
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/issuers" element={<Issuers />} />
          <Route path="/investors" element={<Investors />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/about" element={<About />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;