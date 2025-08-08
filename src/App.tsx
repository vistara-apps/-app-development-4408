import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { TipPacksPage } from './pages/TipPacksPage';
import { useAppStore } from './store/appStore';

function App() {
  const { user } = useAppStore();

  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/dashboard" element={user ? <DashboardPage /> : <HomePage />} />
          <Route path="/tip-packs" element={<TipPacksPage />} />
        </Routes>
      </AppShell>
    </Router>
  );
}

export default App;