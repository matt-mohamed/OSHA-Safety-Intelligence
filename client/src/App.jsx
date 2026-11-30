import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import SearchResultsPage from './pages/SearchResultsPage.jsx';
import CompanyProfilePage from './pages/CompanyProfilePage.jsx';
import InspectionDetailPage from './pages/InspectionDetailPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="nav-brand">OSHA Safety Intelligence</Link>
        <div className="nav-links">
          <Link to="/search">Search</Link>
          <Link to="/login">Log in</Link>
          <Link to="/signup">Sign up</Link>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchResultsPage />} />

          <Route path="/companies/:companyId" element={<CompanyProfilePage />} />
          <Route path="/companies/:companyId/inspections/:activityNr" element={<InspectionDetailPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;