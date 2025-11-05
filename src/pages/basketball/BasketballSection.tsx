import { useState } from 'react';
import { SportSection } from '../../components/SportSection';
import { Standings } from './Standings';
import { PlayerStats } from './PlayerStats';

export function BasketballSection() {
  const [activeTab, setActiveTab] = useState('standings');

  const tabs = [
    { name: 'Standings', value: 'standings' },
    { name: 'Fixtures', value: 'fixtures' },
    { name: 'Teams', value: 'teams' },
    { name: 'Player Stats', value: 'playerstats' },
    { name: 'Leaders', value: 'leaders' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'standings':
        return <Standings />;
      case 'playerstats':
        return <PlayerStats />;
      default:
        return <div className="text-white text-center py-12">Coming Soon</div>;
    }
  };

  return (
    <SportSection tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </SportSection>
  );
}
