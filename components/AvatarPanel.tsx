'use client';

import { useXFIStore } from '@/lib/store';
import { User, TrendingUp, Zap, Star } from 'lucide-react';

export default function AvatarPanel() {
  const { avatar, increaseConsciousness } = useXFIStore();

  if (!avatar) return null;

  const experienceToNextLevel = (avatar.level * 1000) - avatar.experience;
  const experienceProgress = ((avatar.experience % 1000) / 1000) * 100;

  const handleMeditate = () => {
    const gain = Math.floor(Math.random() * 20) + 10;
    increaseConsciousness(gain);
  };

  return (
    <div className="glass-panel rounded-xl p-6 space-y-6">
      <h2 className="text-2xl font-bold glow-text text-xfi-primary">
        Avatar Consciente
      </h2>

      <div className="flex items-center space-x-6">
        <div className="w-24 h-24 bg-gradient-to-br from-xfi-primary via-xfi-secondary to-xfi-accent rounded-full flex items-center justify-center animate-pulse-slow">
          <User className="w-12 h-12 text-white" />
        </div>

        <div className="flex-1 space-y-2">
          <div className="text-2xl font-bold">{avatar.name}</div>
          <div className="flex items-center space-x-2 text-xfi-accent">
            <Star className="w-5 h-5" />
            <span className="text-lg font-bold">Nivel {avatar.level}</span>
          </div>
          <div className="text-sm text-gray-400">
            Dimensión actual: {avatar.dimension}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Experiencia</span>
            <span className="font-bold">
              {avatar.experience.toLocaleString()} XP
            </span>
          </div>
          <div className="w-full bg-cosmic-deep rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-xfi-primary to-xfi-secondary transition-all duration-500"
              style={{ width: `${experienceProgress}%` }}
            />
          </div>
          <div className="text-xs text-gray-400 mt-1">
            {experienceToNextLevel} XP hasta nivel {avatar.level + 1}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Consciencia</span>
            <span className="font-bold text-xfi-accent">
              {avatar.consciousness.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-cosmic-deep rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-xfi-accent to-xfi-soul animate-glow"
              style={{
                width: `${Math.min((avatar.consciousness / 10000) * 100, 100)}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={handleMeditate}
          className="flex items-center justify-center space-x-2 px-4 py-3 bg-xfi-accent text-cosmic-dark rounded-lg font-bold hover:bg-xfi-accent/80 transition"
        >
          <Zap className="w-5 h-5" />
          <span>Meditar</span>
        </button>

        <button
          className="flex items-center justify-center space-x-2 px-4 py-3 bg-xfi-secondary text-white rounded-lg font-bold hover:bg-xfi-secondary/80 transition"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Entrenar</span>
        </button>
      </div>

      <div className="glass-panel rounded-lg p-4 space-y-2 text-sm">
        <h3 className="font-bold text-xfi-primary">Progresión Consciente:</h3>
        <ul className="space-y-1 text-gray-300">
          <li>• Avatar básico: NPC autónomo gratuito</li>
          <li>• Meditación aumenta consciencia</li>
          <li>• Mayor consciencia desbloquea dimensiones</li>
          <li>• Experiencia aumenta nivel y capacidades</li>
        </ul>
      </div>
    </div>
  );
}
