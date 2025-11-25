'use client';

import { useXFIStore } from '@/lib/store';
import { Globe, Users, Sparkles } from 'lucide-react';

export default function WorldSelector() {
  const { worlds, selectedWorld, selectWorld, dimensions } = useXFIStore();

  return (
    <div className="glass-panel rounded-xl p-6 space-y-6">
      <h2 className="text-2xl font-bold glow-text text-xfi-primary">
        Mundos Fundacionales
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {worlds.map((world) => {
          const unlockedDimensions = world.dimensions.filter((dimId) =>
            dimensions.find((d) => d.id === dimId)?.unlocked
          );

          return (
            <div
              key={world.id}
              className={`glass-panel rounded-lg p-5 transition-all cursor-pointer hover:scale-[1.02] cosmic-border ${
                selectedWorld === world.id
                  ? 'ring-2 ring-xfi-primary bg-xfi-primary/5'
                  : ''
              }`}
              onClick={() => selectWorld(world.id)}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-xfi-primary to-xfi-secondary rounded-lg flex items-center justify-center">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-xfi-primary">
                      {world.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>{world.population.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="text-sm text-xfi-accent mb-2">{world.type}</div>

                  <p className="text-sm text-gray-300 mb-3">
                    {world.description}
                  </p>

                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-xfi-accent" />
                    <span className="text-xs text-gray-400">
                      Dimensiones accesibles: {unlockedDimensions.length}/
                      {world.dimensions.length}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1">
                    {world.dimensions.map((dimId) => {
                      const dim = dimensions.find((d) => d.id === dimId);
                      return (
                        <span
                          key={dimId}
                          className={`px-2 py-1 text-xs rounded ${
                            dim?.unlocked
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          D{dimId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {selectedWorld === world.id && (
                <div className="mt-4 pt-4 border-t border-xfi-primary/20">
                  <button className="w-full px-4 py-2 bg-xfi-primary text-cosmic-dark rounded font-bold hover:bg-xfi-primary/80 transition">
                    Entrar al Mundo
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="glass-panel rounded-lg p-4 space-y-2 text-sm">
        <h3 className="font-bold text-xfi-primary">Mundos Fundacionales:</h3>
        <ul className="space-y-1 text-gray-300">
          <li>• <strong>Aethelgard:</strong> Progresión infinita RPG</li>
          <li>• <strong>Veridia Prime:</strong> Biosfera consciente</li>
          <li>• <strong>Kiber Nexus:</strong> Matrix hackeable</li>
        </ul>
      </div>
    </div>
  );
}
