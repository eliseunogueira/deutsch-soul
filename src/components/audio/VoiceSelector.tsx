import { useState } from 'react';

interface VoiceSelectorProps {
    voices: SpeechSynthesisVoice[];
    selectedVoice: SpeechSynthesisVoice | null;
    onVoiceChange: (voice: SpeechSynthesisVoice) => void;
}

export function VoiceSelector({ voices, selectedVoice, onVoiceChange }: VoiceSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState<'all' | 'local' | 'online'>('all');

    const localVoices = voices.filter(v => v.localService);
    const onlineVoices = voices.filter(v => !v.localService);

    const filteredVoices = filter === 'all' ? voices :
        filter === 'local' ? localVoices :
            onlineVoices;

    if (voices.length === 0) {
        return (
            <button disabled className="btn-secondary w-full">
                ⏳ Carregando vozes...
            </button>
        );
    }

    return (
        <div className="relative">
            {/* Botão Principal */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-white border-2 border-soul-gray-200 rounded-xl px-4 py-3
                   flex items-center gap-3 transition-all duration-200
                   hover:border-soul-red hover:shadow-soft text-left"
            >
                <span className="text-2xl">🎙️</span>
                <div className="flex-1 min-w-0">
                    <div className="text-xs text-soul-gray-500 font-medium">Voz selecionada</div>
                    <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-soul-gray-900 truncate">
              {selectedVoice?.name || 'Selecionar Voz'}
            </span>
                        {selectedVoice && (
                            <span className={`badge ${selectedVoice.localService ? 'badge-local' : 'badge-online'}`}>
                {selectedVoice.localService ? '💻 Local' : '☁️ Online'}
              </span>
                        )}
                    </div>
                </div>
                <span className="text-soul-gray-400 text-sm">
          {isOpen ? '▲' : '▼'}
        </span>
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-soul-gray-200
                        rounded-xl shadow-elevated z-50 overflow-hidden">

                    {/* Filtros */}
                    <div className="flex gap-2 p-3 bg-soul-gray-50 border-b border-soul-gray-100">
                        <button
                            onClick={() => setFilter('all')}
                            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${filter === 'all'
                                ? 'bg-soul-red text-white'
                                : 'bg-white text-soul-gray-700 hover:bg-soul-gray-100'}`}
                        >
                            Todas ({voices.length})
                        </button>
                        <button
                            onClick={() => setFilter('local')}
                            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${filter === 'local'
                                ? 'bg-soul-red text-white'
                                : 'bg-white text-soul-gray-700 hover:bg-soul-gray-100'}`}
                        >
                            💻 Locais ({localVoices.length})
                        </button>
                        <button
                            onClick={() => setFilter('online')}
                            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${filter === 'online'
                                ? 'bg-soul-red text-white'
                                : 'bg-white text-soul-gray-700 hover:bg-soul-gray-100'}`}
                        >
                            ☁️ Online ({onlineVoices.length})
                        </button>
                    </div>

                    {/* Lista */}
                    <div className="max-h-96 overflow-y-auto">
                        {filteredVoices.length === 0 ? (
                            <div className="p-8 text-center text-soul-gray-500 italic">
                                Nenhuma voz encontrada
                            </div>
                        ) : (
                            filteredVoices.map((voice, index) => {
                                const isPremium = voice.name.includes('Natural') ||
                                    voice.name.includes('Google') ||
                                    voice.name.includes('Neural');
                                const isSelected = selectedVoice?.name === voice.name;

                                return (
                                    <div
                                        key={index}
                                        onClick={() => {
                                            onVoiceChange(voice);
                                            setIsOpen(false);
                                        }}
                                        className={`px-4 py-3 cursor-pointer border-b border-soul-gray-100 
                                transition-all duration-150
                                ${isSelected
                                            ? 'bg-red-50 border-l-4 border-l-soul-red'
                                            : 'hover:bg-soul-gray-50'}`}
                                    >
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-soul-gray-900">
                          {voice.name}
                        </span>
                                                <span className={`badge ${voice.localService ? 'badge-local' : 'badge-online'}`}>
                          {voice.localService ? '💻 Local' : '☁️ Online'}
                        </span>
                                            </div>
                                            <span className="text-xs bg-soul-gray-100 text-soul-gray-600 px-2 py-0.5 rounded">
                        {voice.lang}
                      </span>
                                        </div>

                                        {isPremium && (
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="badge badge-premium">✨ Premium</span>
                                                <span className="text-xs text-soul-gray-500 italic">
                          Voz natural de alta qualidade
                        </span>
                                            </div>
                                        )}

                                        {voice.localService && (
                                            <div className="flex items-center gap-1 mt-1 text-xs text-soul-gray-500">
                                                <span>ℹ️</span>
                                                <span>Instalada no sistema - funciona offline</span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}