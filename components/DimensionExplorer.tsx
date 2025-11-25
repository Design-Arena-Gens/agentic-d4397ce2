'use client';

import { useXFIStore } from '@/lib/store';
import { Lock, Unlock, Zap, Eye, Layers } from 'lucide-react';

const TYPE_COLORS = {
  base: 'border-blue-500 bg-blue-500/10',
  superior: 'border-purple-500 bg-purple-500/10',
  metacosmic: 'border-pink-500 bg-pink-500/10',
  primordial: 'border-yellow-500 bg-yellow-500/10',
};

const TYPE_ICONS = {
  base: Layers,
  superior: Eye,
  metacosmic: Zap,
  primordial: Lock,
};

export default function DimensionExplorer() {
  const { dimensions, avatar, selectedDimension, selectDimension, increaseConsciousness } =
    useXFIStore();

  if (!avatar) return null;

  const handleExplore = (dimensionId: number) => {
    selectDimension(dimensionId);
    const consciousnessGain = Math.floor(Math.random() * 10) + 5;
    increaseConsciousness(consciousnessGain);
  };

  return (
    <div className="glass-panel rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold glow-text text-xfi-primary">
          Explorador Dimensional
        </h2>
        <div className="text-sm text-gray-400">
          Dimensión actual: <span className="font-bold text-xfi-accent">{selectedDimension}</span>
        </div>
      </div>

      <div className="space-y-3">
        {dimensions.map((dimension) => {
          const TypeIcon = TYPE_ICONS[dimension.type];
          const colorClass = TYPE_COLORS[dimension.type];
          const canAccess = dimension.unlocked || avatar.consciousness >= dimension.requiredConsciousness;

          return (
            <div
              key={dimension.id}
              className={`border-2 rounded-lg p-4 transition-all ${colorClass} ${
                selectedDimension === dimension.id
                  ? 'ring-2 ring-xfi-primary scale-[1.02]'
                  : ''
              } ${canAccess ? 'cursor-pointer hover:scale-[1.01]' : 'opacity-50'}`}
              onClick={() => canAccess && handleExplore(dimension.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <TypeIcon className="w-5 h-5" />
                    <span className="font-bold text-lg">
                      Dimensión {dimension.id}: {dimension.name}
                    </span>
                    {dimension.unlocked ? (
                      <Unlock className="w-4 h-4 text-green-400" />
                    ) : (
                      <Lock className="w-4 h-4 text-red-400" />
                    )}
                  </div>

                  <p className="text-sm text-gray-300 mb-2">
                    {dimension.description}
                  </p>

                  <div className="flex items-center space-x-4 text-xs">
                    <span className="px-2 py-1 bg-cosmic-deep rounded">
                      Tipo: {dimension.type}
                    </span>
                    <span className="px-2 py-1 bg-cosmic-deep rounded">
                      Consciencia requerida: {dimension.requiredConsciousness}
                    </span>
                  </div>
                </div>

                {canAccess && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExplore(dimension.id);
                    }}
                    className="ml-4 px-4 py-2 bg-xfi-primary text-cosmic-dark rounded font-bold hover:bg-xfi-primary/80 transition"
                  >
                    Explorar
                  </button>
                )}
              </div>

              {!canAccess && (
                <div className="mt-3 text-sm text-red-400">
                  Necesitas {dimension.requiredConsciousness - avatar.consciousness} más de
                  consciencia para desbloquear
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="glass-panel rounded-lg p-4 space-y-2 text-sm">
        <h3 className="font-bold text-xfi-primary">Realidades Anidadas:</h3>
        <ul className="space-y-1 text-gray-300">
          <li>• <strong>Base (1-12):</strong> Física estándar</li>
          <li>• <strong>Superiores (13-20):</strong> Conciencia expandida</li>
          <li>• <strong>Metacósmicas (21-30):</strong> Existencia pura</li>
          <li>• <strong>Primordiales (31+):</strong> Fuente pre-cósmica</li>
        </ul>
      </div>
    </div>
  );
}
