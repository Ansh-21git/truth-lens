// Utility functions for text-to-speech using ElevenLabs API

export interface TextToSpeechOptions {
  text: string;
  voiceId?: string;
  modelId?: string;
  language?: string;
}

export const generateSpeech = async (options: TextToSpeechOptions): Promise<Blob> => {
  const {
    text,
    voiceId = "pNInz6obpgDQGcFmaJgB", // Adam voice
    modelId = "eleven_multilingual_v2"
  } = options;

  try {
    // In production, this would call your backend API
    // For now, we'll simulate the response
    console.log("Generating speech for:", text);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create a dummy audio blob (in production, this would be the actual audio)
    const dummyAudio = new Blob([], { type: 'audio/mpeg' });
    return dummyAudio;
    
  } catch (error) {
    console.error("Error generating speech:", error);
    throw new Error("Failed to generate speech");
  }
};

export const getVoiceForLanguage = (languageCode: string): string => {
  const voiceMap: { [key: string]: string } = {
    'en': 'pNInz6obpgDQGcFmaJgB', // Adam
    'hi': '9BWtsMINqrJLrRacOk9x', // Aria (multilingual)
    'hi-en': '9BWtsMINqrJLrRacOk9x', // Aria for Hinglish
    'bn': 'EXAVITQu4vr4xnSDxMaL', // Sarah (multilingual)
    'te': 'FGY2WhTYpPnrIDTdsKH5', // Laura (multilingual)
    'mr': 'IKne3meq5aSn9XLyUdCD', // Charlie (multilingual)
    'ta': 'JBFqnCBsd6RMkjVDRZzb', // George (multilingual)
    'gu': 'N2lVS1w4EtoT3dr4eOWO', // Callum (multilingual)
    'kn': 'SAz9YHcvj6GT2YYXdXww', // River (multilingual)
  };

  return voiceMap[languageCode] || voiceMap['en'];
};