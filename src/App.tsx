import React, { useState } from 'react';
import { View, Influencer } from './types';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import ProductAnalysis from './components/ProductAnalysis';
import Discovery from './components/Discovery';
import InfluencerProfile from './components/InfluencerProfile';
import Campaigns from './components/Campaigns';
import AnalysisProgress from './components/AnalysisProgress';
import MatchReport from './components/MatchReport';
import InfluencerMarketplace from './components/InfluencerMarketplace';
import { AnimatePresence, motion } from 'motion/react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);
  const [analysisResults, setAnalysisResults] = useState<Influencer[] | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const handleProfileClick = (influencer: Influencer) => {
    setSelectedInfluencer(influencer);
    setCurrentView('profile');
  };

  const handleMatchReportClick = (influencer: Influencer) => {
    setSelectedInfluencer(influencer);
    setCurrentView('influencer-analysis');
  };

  const handleStartAnalysis = (results: Influencer[], error?: string) => {
    setAnalysisResults(results);
    setAnalysisError(error || null);
    setCurrentView('analysis-progress');
  };

  const handleAnalysisComplete = () => {
    setCurrentView('discovery');
  };

  const handleBackToAnalysis = () => {
    setCurrentView('product-analysis');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'product-analysis':
        return <ProductAnalysis onStartAnalysis={handleStartAnalysis} />;
      case 'discovery':
        return (
          <Discovery 
            onProfileClick={handleProfileClick} 
            onMatchReportClick={handleMatchReportClick}
            onBack={handleBackToAnalysis}
            initialInfluencers={analysisResults || undefined}
            analysisError={analysisError || undefined}
          />
        );
      case 'campaigns':
        return <Campaigns />;
      case 'profile':
        return selectedInfluencer ? (
          <InfluencerProfile 
            influencer={selectedInfluencer} 
            onBack={() => setCurrentView('match-reports')} 
            onMatchReportClick={handleMatchReportClick}
          />
        ) : (
          <ProductAnalysis onStartAnalysis={handleStartAnalysis} />
        );
      case 'analysis-progress':
        return <AnalysisProgress onComplete={handleAnalysisComplete} />;
      case 'match-reports':
        return (
          <InfluencerMarketplace 
            onProfileClick={handleProfileClick} 
            onMatchReportClick={handleMatchReportClick}
          />
        );
      case 'influencer-analysis':
        return selectedInfluencer ? (
          <MatchReport 
            influencer={selectedInfluencer} 
            onBack={() => setCurrentView('match-reports')} 
          />
        ) : (
          <Dashboard />
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/10 selection:text-primary">
      {currentView !== 'analysis-progress' && (
        <>
          <Sidebar currentView={currentView} onViewChange={setCurrentView} />
          <TopBar />
        </>
      )}
      
      <main className={`transition-all duration-300 ${currentView === 'analysis-progress' ? '' : 'pl-64 pt-16'}`}>
        <div className={currentView === 'analysis-progress' ? '' : 'p-8 max-w-[1600px] mx-auto'}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default App;
