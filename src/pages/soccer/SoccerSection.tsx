import { useState } from 'react';
import { SportSection } from '../../components/SportSection';
import { LeagueTable } from './LeagueTable';
import { Fixtures } from './Fixtures';
import { Players } from './Players';

export function SoccerSection() {
  const [activeTab, setActiveTab] = useState('table');

  const tabs = [
    { name: 'League Table', value: 'table' },
    { name: 'Fixtures/Results', value: 'fixtures' },
    { name: 'Players', value: 'players' },
    { name: 'Match Stats', value: 'matchstats' },
    { name: 'Leaders', value: 'leaders' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'table':
        return <LeagueTable />;
      case 'fixtures':
        return <Fixtures />;
      case 'players':
        return <Players />;
      case 'matchstats':
        return <div className="text-white text-center py-12">Match Stats - Coming Soon</div>;
      case 'leaders':
        return <div className="text-white text-center py-12">Leaders - Coming Soon</div>;
      default:
        return <LeagueTable />;
    }
  };

  return (
    <SportSection tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </SportSection>
  );
}
