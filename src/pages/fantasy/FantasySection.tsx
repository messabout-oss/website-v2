import { useState } from 'react';
import { SportSection } from '../../components/SportSection';
import { MyTeam } from './MyTeam';
import { Leaderboard } from './Leaderboard';

export function FantasySection() {
  const [activeTab, setActiveTab] = useState('myteam');

  const tabs = [
    { name: 'My Team', value: 'myteam' },
    { name: 'Leaderboard', value: 'leaderboard' },
    { name: 'Player Pool', value: 'pool' },
    { name: 'Weekly Matchups', value: 'matchups' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'myteam':
        return <MyTeam />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'pool':
        return <div className="text-white text-center py-12">Player Pool - Coming Soon</div>;
      case 'matchups':
        return <div className="text-white text-center py-12">Weekly Matchups - Coming Soon</div>;
      default:
        return <MyTeam />;
    }
  };

  return (
    <SportSection tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </SportSection>
  );
}
