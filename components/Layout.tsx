
import React, { ReactNode } from 'react';
import { LayoutDashboard, User, Sword, Coins } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

interface LayoutProps {
  children: ReactNode;
  currentView: 'dashboard' | 'quests' | 'profile';
  onViewChange: (view: 'dashboard' | 'quests' | 'profile') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  const { gold } = useGameStore();

  const NavItem = ({ view, icon: Icon, label }: { view: 'dashboard' | 'quests' | 'profile', icon: any, label: string }) => (
    <button
      onClick={() => onViewChange(view)}
      className={`flex flex-col md:flex-row items-center md:space-x-3 p-2 md:px-4 md:py-3 rounded-lg transition-all duration-200
        ${currentView === view 
          ? 'text-blue-400 bg-blue-400/10 md:bg-gray-800' 
          : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/50'
        }`}
    >
      <Icon className="w-6 h-6 md:w-5 md:h-5 mb-1 md:mb-0" />
      <span className="text-xs md:text-sm font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-950 text-gray-100 font-sans selection:bg-blue-500/30">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 fixed h-full border-r border-gray-800 bg-gray-900 z-20">
        <div className="p-6">
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            LEVEL UP LIFE
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem view="quests" icon={Sword} label="Quest Log" />
          <NavItem view="profile" icon={User} label="Character Profile" />
        </nav>

        <div className="p-6 border-t border-gray-800">
          <div className="flex items-center justify-between bg-gray-950 p-3 rounded-xl border border-gray-800">
            <span className="text-sm text-gray-400">Current Gold</span>
            <div className="flex items-center text-yellow-400 font-mono font-bold">
              <Coins className="w-4 h-4 mr-2" />
              {gold}
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar (Gold) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-gray-900/80 backdrop-blur-md border-b border-gray-800 z-20 flex items-center justify-between px-4">
        <span className="font-bold text-lg bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">LUL</span>
        <div className="flex items-center text-yellow-400 font-mono font-bold text-sm">
          <Coins className="w-4 h-4 mr-1.5" />
          {gold}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pt-16 pb-24 md:py-8 px-4 md:px-8 overflow-y-auto min-h-screen">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-gray-900 border-t border-gray-800 z-30 pb-safe">
        <div className="grid grid-cols-3 h-full pb-4 px-2">
          <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem view="quests" icon={Sword} label="Quests" />
          <NavItem view="profile" icon={User} label="Profile" />
        </div>
      </nav>

    </div>
  );
};
