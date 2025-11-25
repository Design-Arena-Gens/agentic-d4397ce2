'use client';

import { useState } from 'react';
import { useXFIStore } from '@/lib/store';
import { Coins, TrendingUp, Clock, Heart, Lock, Unlock } from 'lucide-react';

const TOKEN_ICONS = {
  XFI: Coins,
  REAL: TrendingUp,
  TIME: Clock,
  SOUL: Heart,
};

const TOKEN_COLORS = {
  XFI: 'text-xfi-primary',
  REAL: 'text-green-400',
  TIME: 'text-blue-400',
  SOUL: 'text-xfi-soul',
};

export default function TokenPanel() {
  const { avatar, stakeTokens, claimRewards, updateTokenBalance } = useXFIStore();
  const [stakeAmounts, setStakeAmounts] = useState<Record<string, string>>({});

  if (!avatar) return null;

  const handleStake = (symbol: string) => {
    const amount = parseInt(stakeAmounts[symbol] || '0');
    if (amount > 0) {
      stakeTokens(symbol, amount);
      setStakeAmounts({ ...stakeAmounts, [symbol]: '' });
    }
  };

  const simulateRewards = (symbol: string) => {
    const token = avatar.tokens.find((t) => t.symbol === symbol);
    if (token && token.staked > 0) {
      const apy = 0.05;
      const dailyReward = (token.staked * apy) / 365;
      updateTokenBalance(symbol, dailyReward);
    }
  };

  return (
    <div className="glass-panel rounded-xl p-6 space-y-6">
      <h2 className="text-2xl font-bold glow-text text-xfi-primary">
        Tokens del Ecosistema
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {avatar.tokens.map((token) => {
          const Icon = TOKEN_ICONS[token.symbol];
          const colorClass = TOKEN_COLORS[token.symbol];
          const isTransferable = token.symbol !== 'SOUL';

          return (
            <div
              key={token.symbol}
              className="glass-panel rounded-lg p-4 space-y-3 cosmic-border"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon className={`w-6 h-6 ${colorClass}`} />
                  <span className={`text-xl font-bold ${colorClass}`}>
                    {token.symbol}
                  </span>
                </div>
                {isTransferable ? (
                  <Unlock className="w-4 h-4 text-green-400" />
                ) : (
                  <Lock className="w-4 h-4 text-red-400" />
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Balance:</span>
                  <span className="font-bold">
                    {token.balance.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Staked:</span>
                  <span className="font-bold text-green-400">
                    {token.staked.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Rewards:</span>
                  <span className="font-bold text-xfi-accent">
                    {token.rewards.toFixed(2)}
                  </span>
                </div>
              </div>

              {token.symbol !== 'SOUL' && (
                <div className="space-y-2">
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Cantidad"
                      value={stakeAmounts[token.symbol] || ''}
                      onChange={(e) =>
                        setStakeAmounts({
                          ...stakeAmounts,
                          [token.symbol]: e.target.value,
                        })
                      }
                      className="flex-1 px-3 py-2 bg-cosmic-deep rounded border border-xfi-primary/30 focus:border-xfi-primary outline-none"
                      min="0"
                      max={token.balance}
                    />
                    <button
                      onClick={() => handleStake(token.symbol)}
                      className="px-4 py-2 bg-xfi-primary text-cosmic-dark rounded font-bold hover:bg-xfi-primary/80 transition"
                    >
                      Stake
                    </button>
                  </div>

                  {token.staked > 0 && (
                    <button
                      onClick={() => simulateRewards(token.symbol)}
                      className="w-full px-4 py-2 bg-xfi-accent text-cosmic-dark rounded font-bold hover:bg-xfi-accent/80 transition text-sm"
                    >
                      Simular Rewards (1 día)
                    </button>
                  )}

                  {token.rewards > 0 && (
                    <button
                      onClick={() => claimRewards(token.symbol)}
                      className="w-full px-4 py-2 bg-green-500 text-white rounded font-bold hover:bg-green-600 transition text-sm"
                    >
                      Reclamar Rewards
                    </button>
                  )}
                </div>
              )}

              {token.symbol === 'SOUL' && (
                <div className="text-xs text-gray-400 italic">
                  Token de reputación - No transferible
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="glass-panel rounded-lg p-4 space-y-2 text-sm">
        <h3 className="font-bold text-xfi-primary">Economía Circular:</h3>
        <ul className="space-y-1 text-gray-300">
          <li>• Emisión: 5% APY decreciente</li>
          <li>• Quemado: 1% transacciones + 50% fees</li>
          <li>• Staking: 40% recompensas emisión</li>
          <li>• Creadores: 25% recompensas emisión</li>
        </ul>
      </div>
    </div>
  );
}
