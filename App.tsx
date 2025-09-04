import React, { useState, useEffect, useMemo } from 'react';
import type { Voice, Model, GenerateAudioParams } from './types';
import { VoiceSettings } from './components/VoiceSettings';
import { TextArea } from './components/TextArea';
import { AudioPlayer } from './components/AudioPlayer';
import { Header } from './components/Header';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { generateAudio, fetchVoices, fetchModels } from './services/elevenLabsService';

// API Key is hardcoded as per user request.

// Model details including character limits and descriptions.
const MODEL_DETAILS: Record<string, { charLimit: number; description: string }> = {
    'eleven_monolingual_v1': { 
        charLimit: 2500, 
        description: 'High-quality, low-latency model optimized for English speech.' 
    },
    'eleven_multilingual_v1': { 
        charLimit: 2500, 
        description: 'Supports multiple languages, allowing for diverse text-to-speech applications.' 
    },
    'eleven_multilingual_v2': { 
        charLimit: 5000, 
        description: 'The latest multilingual model, offering improved performance and language support.' 
    },
     'eleven_turbo_v2': {
        charLimit: 5000,
        description: 'A faster version of the v2 model, optimized for latency-sensitive applications.'
    },
};

export default function App() {
  // Use the API key provided by the user directly.
  const [apiKey] = useState<string>('sk_f7709738dbcf39751b3155105d7baaee9c457ad3b1837594');
  const [text, setText] = useState("Hello, this is a test of the ElevenLabs API. I can't believe it's not butter!");
  const [voices, setVoices] = useState<Voice[]>([]);
  const [models, setModels] = useState<Model[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<Voice | null>(null);
  const [selectedModelId, setSelectedModelId] = useState<string>('eleven_multilingual_v2');
  const [stability, setStability] = useState(0.5);
  const [similarityBoost, setSimilarityBoost] = useState(0.75);
  const [styleExaggeration, setStyleExaggeration] = useState(0.45);
  const [speed, setSpeed] = useState(1.0);
  const [useSpeakerBoost, setUseSpeakerBoost] = useState(true);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadInitialData() {
      setError(null);
      setLoading(true);

      try {
        const [fetchedVoices, fetchedModels] = await Promise.all([
          fetchVoices(apiKey),
          fetchModels(apiKey),
        ]);

        const modelsWithDetails = fetchedModels.map(m => ({
            ...m,
            ...MODEL_DETAILS[m.model_id]
        }));

        setModels(modelsWithDetails);
        setVoices(fetchedVoices);

        if (fetchedVoices.length > 0) {
          setSelectedVoice(fetchedVoices[0]);
        }
        if (modelsWithDetails.length > 0 && !modelsWithDetails.some(m => m.model_id === selectedModelId)) {
            setSelectedModelId(modelsWithDetails[0].model_id);
        }
      } catch (err: any) {
        // If the key is invalid, just display the error.
        setError(err.message || 'Failed to load initial data.');
      } finally {
        setLoading(false);
      }
    }
    loadInitialData();
  }, [apiKey]);

  const handleGenerate = async () => {
    if (!text || !selectedVoice || !selectedModelId || generating) {
      return;
    }

    setGenerating(true);
    setError(null);
    setAudioUrl(null);

    try {
      const params: GenerateAudioParams = {
        apiKey: apiKey,
        text,
        voiceId: selectedVoice.voice_id,
        modelId: selectedModelId,
        voiceSettings: { 
          stability, 
          similarity_boost: similarityBoost, 
          style: styleExaggeration, 
          use_speaker_boost: useSpeakerBoost,
          speed: speed
        },
      };
      const blob = await generateAudio(params);
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (err: any)      {
      setError(err.message || 'An unknown error occurred during audio generation.');
    } finally {
      setGenerating(false);
    }
  };
  
  const selectedModel = useMemo(() => models.find(m => m.model_id === selectedModelId), [models, selectedModelId]);
  const maxChars = selectedModel?.charLimit ?? 2500;

  if (loading && voices.length === 0 && !error) {
      return (
          <div className="flex justify-center items-center h-screen bg-slate-900">
              <LoadingSpinner />
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Header />

        {error && <ErrorDisplay message={error} />}

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <VoiceSettings
              voices={voices}
              models={models}
              selectedVoice={selectedVoice}
              setSelectedVoice={setSelectedVoice}
              selectedModelId={selectedModelId}
              setSelectedModelId={setSelectedModelId}
              stability={stability}
              setStability={setStability}
              similarityBoost={similarityBoost}
              setSimilarityBoost={setSimilarityBoost}
              styleExaggeration={styleExaggeration}
              setStyleExaggeration={setStyleExaggeration}
              speed={speed}
              setSpeed={setSpeed}
              useSpeakerBoost={useSpeakerBoost}
              setUseSpeakerBoost={setUseSpeakerBoost}
            />
          </div>

          <div className="lg:col-span-2 space-y-8">
            <TextArea text={text} setText={setText} maxChars={maxChars} />
            <div className="flex justify-end">
              <button
                onClick={handleGenerate}
                disabled={generating || !text || !selectedVoice}
                className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors w-full sm:w-auto"
              >
                {generating ? <><LoadingSpinner /> <span className="ml-2">Generating...</span></> : 'Generate Audio'}
              </button>
            </div>
            {audioUrl && <AudioPlayer src={audioUrl} />}
          </div>
        </main>
      </div>
    </div>
  );
}