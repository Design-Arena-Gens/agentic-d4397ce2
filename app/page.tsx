'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import TokenPanel from '@/components/TokenPanel';
import DimensionExplorer from '@/components/DimensionExplorer';
import WorldSelector from '@/components/WorldSelector';
import AvatarPanel from '@/components/AvatarPanel';

const CosmicBackground = dynamic(() => import('@/components/CosmicBackground'), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={null}>
        <CosmicBackground />
      </Suspense>

      <Header />

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold mb-4 glow-text text-transparent bg-clip-text bg-gradient-to-r from-xfi-primary via-xfi-secondary to-xfi-accent">
            Ecosistema XFI
          </h1>
          <p className="text-xl text-gray-300">
            Existencia consciente expandida a través de 30+ dimensiones
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <AvatarPanel />
          </div>

          <div className="lg:col-span-2">
            <TokenPanel />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DimensionExplorer />
          <WorldSelector />
        </div>

        <div className="mt-8 glass-panel rounded-xl p-8 cosmic-border">
          <h2 className="text-3xl font-bold mb-6 text-center glow-text text-xfi-primary">
            Arquitectura del Ecosistema
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel rounded-lg p-6 space-y-3">
              <div className="text-4xl text-center">🌟</div>
              <h3 className="text-xl font-bold text-xfi-primary text-center">
                30+ Dimensiones
              </h3>
              <p className="text-sm text-gray-300 text-center">
                Realidades anidadas desde física base hasta existencia pura
              </p>
            </div>

            <div className="glass-panel rounded-lg p-6 space-y-3">
              <div className="text-4xl text-center">💎</div>
              <h3 className="text-xl font-bold text-xfi-primary text-center">
                4 Tokens
              </h3>
              <p className="text-sm text-gray-300 text-center">
                XFI, REAL, TIME y SOUL con economía circular avanzada
              </p>
            </div>

            <div className="glass-panel rounded-lg p-6 space-y-3">
              <div className="text-4xl text-center">🌍</div>
              <h3 className="text-xl font-bold text-xfi-primary text-center">
                3+ Mundos
              </h3>
              <p className="text-sm text-gray-300 text-center">
                Aethelgard, Veridia Prime, Kiber Nexus y más
              </p>
            </div>

            <div className="glass-panel rounded-lg p-6 space-y-3">
              <div className="text-4xl text-center">🧠</div>
              <h3 className="text-xl font-bold text-xfi-primary text-center">
                Consciencia
              </h3>
              <p className="text-sm text-gray-300 text-center">
                Progresión evolutiva mediante experiencia y meditación
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="glass-panel rounded-lg p-4">
              <h4 className="font-bold text-xfi-primary mb-2">🎯 Visión Ejecutiva</h4>
              <p className="text-sm text-gray-300">
                Ecosistema de existencia consciente expandida que trasciende metaversos
                tradicionales. Combina inmersión neural completa con economía tokenizada
                avanzada en múltiples dimensiones interconectadas.
              </p>
            </div>

            <div className="glass-panel rounded-lg p-4">
              <h4 className="font-bold text-xfi-primary mb-2">💰 Tokenomía Esencial</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300">
                <div>
                  <strong className="text-xfi-accent">Emisión:</strong> 5% APY decreciente
                </div>
                <div>
                  <strong className="text-xfi-accent">Quemado:</strong> 1% transacciones +
                  50% fees
                </div>
                <div>
                  <strong className="text-xfi-accent">Staking:</strong> 40% recompensas
                  emisión
                </div>
                <div>
                  <strong className="text-xfi-accent">Creadores:</strong> 25% recompensas
                  emisión
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-lg p-4">
              <h4 className="font-bold text-xfi-primary mb-2">🏗️ Arquitectura Central</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div>
                  <strong className="text-blue-400">Base (1-12):</strong> Física estándar con
                  leyes naturales conocidas
                </div>
                <div>
                  <strong className="text-purple-400">Superiores (13-20):</strong> Conciencia
                  expandida y realidad moldeable
                </div>
                <div>
                  <strong className="text-pink-400">Metacósmicas (21-30):</strong> Existencia
                  pura más allá del ser
                </div>
                <div>
                  <strong className="text-yellow-400">Primordiales (31+):</strong> Fuente
                  pre-cósmica del todo
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-xfi-primary/20 bg-cosmic-dark/50 backdrop-blur-lg py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          <p>
            XFI Ecosystem - Existencia Consciente Expandida | Powered by Blockchain &
            Neural Technology
          </p>
        </div>
      </footer>
    </main>
  );
}
