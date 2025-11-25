'use client';

import { useXFIStore } from '@/lib/store';
import { Wallet, User, Sparkles } from 'lucide-react';

export default function Header() {
  const { avatar } = useXFIStore();

  if (!avatar) return null;

  const xfiToken = avatar.tokens.find((t) => t.symbol === 'XFI');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-xfi-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold glow-text text-xfi-primary">
              XFI ECOSYSTEM
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 px-4 py-2 glass-panel rounded-lg">
              <Sparkles className="w-5 h-5 text-xfi-accent" />
              <div>
                <div className="text-xs text-gray-400">Consciencia</div>
                <div className="text-sm font-bold text-xfi-accent">
                  {avatar.consciousness.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 px-4 py-2 glass-panel rounded-lg">
              <Wallet className="w-5 h-5 text-xfi-primary" />
              <div>
                <div className="text-xs text-gray-400">XFI Balance</div>
                <div className="text-sm font-bold text-xfi-primary">
                  {xfiToken?.balance.toLocaleString() || 0}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 px-4 py-2 glass-panel rounded-lg">
              <User className="w-5 h-5 text-xfi-secondary" />
              <div>
                <div className="text-xs text-gray-400">{avatar.name}</div>
                <div className="text-sm font-bold text-xfi-secondary">
                  Nivel {avatar.level}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
