import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Home, Store, Settings, Zap, Target } from 'lucide-react';

export function AppShell({ children, currentView, onViewChange, user, streak, variant = 'default' }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'store', label: 'Tip Packs', icon: Store },
    { id: 'routines', label: 'Routines', icon: Target },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const shellClasses = variant === 'glass' 
    ? 'min-h-screen glass' 
    : 'min-h-screen bg-bg';

  return (
    <div className={shellClasses}>
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">RoutineTips AI</h1>
                <p className="text-sm text-gray-600">Smart tips for daily routines</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {user && (
                <div className="text-right">
                  <p className="text-sm text-gray-600">Streak</p>
                  <p className="text-lg font-bold text-accent">{streak} days</p>
                </div>
              )}
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                    currentView === item.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">© 2024 RoutineTips AI. Timely, non-intrusive micro-tips for your daily routines.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}