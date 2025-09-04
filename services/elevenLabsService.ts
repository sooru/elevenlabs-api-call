import type { Voice, Model, GenerateAudioParams, VoiceSettings } from '../types';

const API_BASE_URL = 'https://api.elevenlabs.io/v1';

/**
 * Fetches the list of available voices from the ElevenLabs API.
 * @param {string} apiKey - The ElevenLabs API key.
 * @returns {Promise<Voice[]>} A promise that resolves to an array of voices.
 */
export async function fetchVoices(apiKey: string): Promise<Voice[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/voices`, {
      headers: { 'xi-api-key': apiKey },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail?.message || `Failed to fetch voices: ${response.statusText}`);
    }

    const data = await response.json();
    return data.voices as Voice[];
  } catch (error) {
    console.error("Error fetching voices:", error);
    const message = error instanceof Error ? error.message : "Could not fetch voices from ElevenLabs API.";
    throw new Error(message);
  }
}

/**
 * Fetches the list of available models from the ElevenLabs API.
 * @param {string} apiKey - The ElevenLabs API key.
 * @returns {Promise<Model[]>} A promise that resolves to an array of models.
 */
export async function fetchModels(apiKey:string): Promise<Model[]> {
   try {
    const response = await fetch(`${API_BASE_URL}/models`, {
      headers: { 'xi-api-key': apiKey },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail?.message || `Failed to fetch models: ${response.statusText}`);
    }

    const data: Model[] = await response.json();
    return data.filter(m => m.can_do_text_to_speech);
  } catch (error) {
    console.error("Error fetching models:", error);
    const message = error instanceof Error ? error.message : "Could not fetch models from ElevenLabs API.";
    throw new Error(message);
  }
}

/**
 * Generates audio from text using the ElevenLabs API based on the new structure.
 * @param {GenerateAudioParams} params - The parameters for audio generation.
 * @returns {Promise<Blob>} A promise that resolves to an audio blob.
 */
export async function generateAudio(params: GenerateAudioParams): Promise<Blob> {
  const { apiKey, text, voiceId, modelId, voiceSettings } = params;
  
  try {
    // The 'style' parameter is only supported by some models.
    // Create a copy of voiceSettings to avoid modifying the original object.
    const finalVoiceSettings: Partial<VoiceSettings> = { ...voiceSettings };
    if (modelId !== 'eleven_multilingual_v2') {
        delete finalVoiceSettings.style;
    }

    const payload = {
      text: text,
      model_id: modelId,
      voice_settings: finalVoiceSettings,
    };

    // The API URL includes an output format query parameter for higher quality audio.
    const url = `${API_BASE_URL}/text-to-speech/${voiceId}?output_format=mp3_44100_128`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail?.message || `API Error: ${response.statusText}`);
    }

    return response.blob();
  } catch (error: any) {
    console.error("Error generating audio:", error);
    throw new Error(error.message || "An unknown error occurred during audio generation.");
  }
}