import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff, Volume2, Languages } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { getVoiceForLanguage } from "@/utils/textToSpeech";

interface VoiceAnalysis {
  transcript: string;
  language: string;
  credibilityScore: number;
  verdict: 'verified' | 'suspicious' | 'disproven' | 'unknown';
  emotionalTriggers: string[];
  biasIndicators: string[];
  sources: Array<{ title: string; credible: boolean }>;
}

export const VoiceFactChecker = () => {
  const { toast } = useToast();
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [analysis, setAnalysis] = useState<VoiceAnalysis | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "Hindi" },
    { code: "hi-en", name: "Hinglish" },
    { code: "bn", name: "Bengali" },
    { code: "te", name: "Telugu" },
    { code: "mr", name: "Marathi" },
    { code: "ta", name: "Tamil" },
    { code: "gu", name: "Gujarati" },
    { code: "kn", name: "Kannada" },
  ];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        processAudio(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      
      toast({
        title: "Recording started",
        description: "Speak your claim or question to fact-check",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not access microphone",
        variant: "destructive",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      setIsAnalyzing(true);
    }
  };

  const processAudio = async (audioBlob: Blob) => {
    // Simulate audio transcription and analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockAnalysis: VoiceAnalysis = {
      transcript: "गर्म पानी पीने से कोरोना ठीक हो जाएगा।",
      language: selectedLanguage,
      credibilityScore: 15,
      verdict: 'disproven',
      emotionalTriggers: ["Fear-based language", "Urgency manipulation", "False hope"],
      biasIndicators: ["Unverified medical claim", "No scientific backing"],
      sources: [
        { title: "WHO Official Statement", credible: true },
        { title: "Indian Medical Association", credible: true },
        { title: "AltNews Fact Check", credible: true }
      ]
    };

    setAnalysis(mockAnalysis);
    setIsAnalyzing(false);

    // Generate voice response using ElevenLabs
    await generateVoiceResponse(mockAnalysis);
  };

  const generateVoiceResponse = async (analysis: VoiceAnalysis) => {
    try {
      const response = `यह दावा गलत है। WHO के अनुसार, गर्म पानी पीने से COVID-19 ठीक नहीं होता। विश्वसनीय स्रोतों से जानकारी लें।`;
      
      // Call our Supabase Edge Function for text-to-speech
      const elevenLabsResponse = await fetch('/functions/v1/text-to-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: response,
          voice_id: getVoiceForLanguage(analysis.language),
          model_id: "eleven_multilingual_v2"
        })
      });

      if (elevenLabsResponse.ok) {
        const audioBlob = await elevenLabsResponse.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        audio.play();
        
        toast({
          title: "Analysis complete",
          description: "Voice response generated successfully",
        });
      } else {
        throw new Error('Voice generation failed');
      }
    } catch (error) {
      console.error("Error generating voice response:", error);
      toast({
        title: "Voice response failed",
        description: "Analysis completed, but voice response unavailable",
        variant: "destructive",
      });
    }
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'verified': return 'verified';
      case 'suspicious': return 'suspicious';
      case 'disproven': return 'disproven';
      default: return 'unknown';
    }
  };

  return (
    <Card className="p-6 space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold flex items-center justify-center gap-3">
          <Languages className="w-6 h-6 text-primary" />
          Voice Fact-Checker
        </h2>
        <p className="text-muted-foreground">
          Speak claims in your language and get instant fact-checks with voice responses
        </p>
      </div>

      {/* Language Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Select Language</label>
        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
          <SelectTrigger>
            <SelectValue placeholder="Choose language" />
          </SelectTrigger>
          <SelectContent>
            {languages.map((lang) => (
              <SelectItem key={lang.code} value={lang.code}>
                {lang.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Recording Controls */}
      <div className="flex flex-col items-center space-y-4">
        <Button
          size="lg"
          variant={isRecording ? "destructive" : "default"}
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isAnalyzing}
          className="w-40 h-40 rounded-full text-lg"
        >
          {isRecording ? (
            <>
              <MicOff className="w-8 h-8 mb-2" />
              Stop Recording
            </>
          ) : isAnalyzing ? (
            "Analyzing..."
          ) : (
            <>
              <Mic className="w-8 h-8 mb-2" />
              Start Recording
            </>
          )}
        </Button>
        
        {isRecording && (
          <p className="text-sm text-muted-foreground animate-pulse">
            Listening... Tap to stop
          </p>
        )}
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-4">
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Transcript:</h3>
            <p className="text-lg">{analysis.transcript}</p>
          </div>

          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Analysis Result</h3>
            <Badge variant={getVerdictColor(analysis.verdict) as any} className="px-4 py-2">
              <Volume2 className="w-4 h-4 mr-2" />
              {analysis.verdict.toUpperCase()}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4 text-center">
              <p className="text-sm text-muted-foreground">Credibility Score</p>
              <p className="text-2xl font-bold text-primary">{analysis.credibilityScore}%</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-sm text-muted-foreground">Emotional Triggers</p>
              <p className="text-2xl font-bold text-suspicious">{analysis.emotionalTriggers.length}</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-sm text-muted-foreground">Bias Indicators</p>
              <p className="text-2xl font-bold text-false">{analysis.biasIndicators.length}</p>
            </Card>
          </div>

          {/* Emotional Triggers */}
          {analysis.emotionalTriggers.length > 0 && (
            <Card className="p-4">
              <h4 className="font-semibold mb-2">🎭 Emotional Manipulation Detected:</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.emotionalTriggers.map((trigger, i) => (
                  <Badge key={i} variant="suspicious" className="text-xs">
                    {trigger}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

          {/* Bias Indicators */}
          {analysis.biasIndicators.length > 0 && (
            <Card className="p-4">
              <h4 className="font-semibold mb-2">⚖️ Bias Detection:</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.biasIndicators.map((bias, i) => (
                  <Badge key={i} variant="disproven" className="text-xs">
                    {bias}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

          {/* Sources */}
          <Card className="p-4">
            <h4 className="font-semibold mb-2">📚 Verified Sources:</h4>
            <div className="space-y-2">
              {analysis.sources.map((source, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="font-medium">{source.title}</span>
                  <Badge variant={source.credible ? "verified" : "disproven"}>
                    {source.credible ? "Credible" : "Unreliable"}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </Card>
  );
};