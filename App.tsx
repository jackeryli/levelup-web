
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Quests } from './pages/Quests';
import { Profile } from './pages/Profile';
import { LevelUpOverlay } from './components/LevelUpOverlay';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'quests' | 'profile'>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'quests':
        return <Quests />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <LevelUpOverlay />
      <Layout currentView={currentView} onViewChange={setCurrentView}>
        {renderView()}
      </Layout>
    </>
  );
}

export default App;
