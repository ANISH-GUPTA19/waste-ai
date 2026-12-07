import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { WasteWiseProvider } from './hooks/useWasteWiseStore';
import { About } from './pages/About';
import { Dashboard } from './pages/Dashboard';
import { DisposalGuide } from './pages/DisposalGuide';
import { EcoPoints } from './pages/EcoPoints';
import { Home } from './pages/Home';
import { LearningCenter } from './pages/LearningCenter';
import { Scanner } from './pages/Scanner';
import { Settings } from './pages/Settings';

export const App: React.FC = () => {
  return (
    <HashRouter>
      <WasteWiseProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scanner" element={<Scanner />} />
            <Route path="/disposal-guide" element={<DisposalGuide />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/eco-points" element={<EcoPoints />} />
            <Route path="/learning-center" element={<LearningCenter />} />
            <Route path="/about" element={<About />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </WasteWiseProvider>
    </HashRouter>
  );
};

export default App;
