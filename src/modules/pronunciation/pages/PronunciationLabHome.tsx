/**
 * PronunciationLabHome Page
 * Main landing page for the Pronunciation Lab module
 */

import { useState } from 'react';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';
import { UNITS, getOrderedPhonemes, PHONEMES, MINIMAL_PAIRS } from '../index';

interface PronunciationLabHomeProps {
  onNavigate?: (page: string, params?: Record<string, string>) => void;
  onSelectPhoneme?: (phonemeId: string) => void;
  onSelectUnit?: (unitId: string) => void;
  onStartExercise?: (phonemeId: string) => void;
}

export const PronunciationLabHome: React.FC<PronunciationLabHomeProps> = ({
  onNavigate,
  onSelectPhoneme,
  onSelectUnit,
  onStartExercise
}) => {
  const progress = usePronunciationProgress();

  const totalPhonemes = Object.keys(progress.phonemes).length;
  const mastered = Object.keys(progress.phonemes).filter(id =>
    progress.phonemes[id].recognitionAccuracy >= 80
  );
  const masteryPercentage = totalPhonemes > 0
    ? Math.round((mastered.length / totalPhonemes) * 100)
    : 0;

  const totalTimeMinutes = progress.totalStudyTime / 60;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Laboratório de Pronúncia
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Pratique a pronúncia do alemão com exercícios baseados em IPA
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard
          title="Domínio Total"
          value={`${masteryPercentage}%`}
          icon="🎯"
        />
        <StatCard
          title="Sessões Completadas"
          value={progress.sessionCount}
          icon="📚"
        />
        <StatCard
          title="Tempo Estudado"
          value={`${totalTimeMinutes.toFixed(1)} min`}
          icon="⏱️"
        />
      </div>

      {/* Units Section */}
      <section className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Unidades de Estudo
        </h2>
        <div className="space-y-3">
          {UNITS.map((unit, idx) => {
            const unitProgress = getOrderedPhonemes().filter(p => unit.phonemesFocus.includes(p.id));
            const masteredInUnit = unitProgress.filter(p =>
              progress.phonemes[p.id]?.recognitionAccuracy >= 70
            ).length;
            const unitCompletion = unitProgress.length > 0
              ? Math.round((masteredInUnit / unitProgress.length) * 100)
              : 0;

            return (
              <button
                key={unit.id}
                onClick={() => onSelectUnit?.(unit.id)}
                className="w-full p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow text-left"
              >
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {unit.title}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {unit.lessons.length} lições • {unit.phonemesFocus.length} fonemas
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {unitCompletion}%
                    </div>
                    <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${unitCompletion}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Start */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Começar Agora
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => onSelectPhoneme?.(Object.keys(PHONEMES)[0] || '')}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🔊</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Vogais</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Pratique as vogais do alemão</p>
          </button>

          <button
            onClick={() => onSelectPhoneme?.(Object.keys(PHONEMES).find(id => id.includes('sch') || id.includes('ch_')) || Object.keys(PHONEMES)[10])}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🔤</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Consoantes</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Frikativos: f, v, s, z</p>
          </button>

          <button
            onClick={() => {
              const pairs = MINIMAL_PAIRS.slice(0, 3);
              if (pairs.length > 0) {
                onStartExercise?.(pairs[0].wordA.audioId || '');
              }
            }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🎯</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Exercícios</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Teste sua percepção</p>
          </button>
        </div>
      </section>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => (
  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
    <div className="flex items-center gap-3">
      <span className="text-2xl">{icon}</span>
      <div>
        <div className="text-xl font-bold text-gray-900 dark:text-gray-100">{value}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">{title}</div>
      </div>
    </div>
  </div>
);