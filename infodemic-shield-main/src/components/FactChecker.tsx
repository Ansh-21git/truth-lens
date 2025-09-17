import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Upload, Search, CheckCircle, AlertTriangle, XCircle, HelpCircle, FileText, Image as ImageIcon, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-image.jpg";

interface AnalysisResult {
  textCredibility: number;
  imageCredibility: number;
  overallScore: number;
  textSources: Array<{ title: string; url: string; credible: boolean }>;
  imageSources: Array<{ title: string; url: string; description: string }>;
  textClaims: string[];
  verdict: 'verified' | 'suspicious' | 'false' | 'unknown';
}

export const FactChecker = () => {
  const { toast } = useToast();
  const [text, setText] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      toast({
        title: "Image uploaded",
        description: `${file.name} ready for analysis`,
      });
    }
  };

  const simulateAnalysis = async () => {
    setIsAnalyzing(true);
    setProgress(0);

    // Simulate text analysis
    await new Promise(resolve => setTimeout(resolve, 1500));
    setProgress(40);

    // Simulate image analysis
    await new Promise(resolve => setTimeout(resolve, 1500));
    setProgress(80);

    // Generate mock results
    const mockResult: AnalysisResult = {
      textCredibility: Math.random() * 100,
      imageCredibility: Math.random() * 100,
      overallScore: 0,
      textSources: [
        { title: "Reuters Fact Check", url: "#", credible: true },
        { title: "Snopes Verification", url: "#", credible: true },
        { title: "Unknown Blog Post", url: "#", credible: false }
      ],
      imageSources: [
        { title: "Original Source Found", url: "#", description: "Getty Images, 2023" },
        { title: "Similar Image", url: "#", description: "Reuters Archive" }
      ],
      textClaims: [
        "Statistical claim about economic data",
        "Reference to scientific study",
        "Quote attribution"
      ],
      verdict: 'verified'
    };

    mockResult.overallScore = (mockResult.textCredibility + mockResult.imageCredibility) / 2;
    
    // Determine verdict based on score
    if (mockResult.overallScore >= 75) mockResult.verdict = 'verified';
    else if (mockResult.overallScore >= 50) mockResult.verdict = 'suspicious';
    else if (mockResult.overallScore >= 25) mockResult.verdict = 'false';
    else mockResult.verdict = 'unknown';

    setProgress(100);
    setResult(mockResult);
    setIsAnalyzing(false);
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'verified': return 'verified';
      case 'suspicious': return 'suspicious';
      case 'false': return 'disproven';
      default: return 'unknown';
    }
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case 'verified': return <CheckCircle className="w-5 h-5" />;
      case 'suspicious': return <AlertTriangle className="w-5 h-5" />;
      case 'false': return <XCircle className="w-5 h-5" />;
      default: return <HelpCircle className="w-5 h-5" />;
    }
  };

  const canAnalyze = text.trim() || image;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative h-96 flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm"></div>
        <div className="relative z-10 text-center space-y-4 text-white px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12" />
            <h1 className="text-5xl font-bold">
              Misinformation Detector
            </h1>
          </div>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            AI-powered fact-checking with multimodal analysis. Verify claims and images with credibility scores and source attribution.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-6 -mt-20 relative z-10">

      {/* Input Section */}
      <Card className="p-6 space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Text to Analyze
          </h2>
          <Textarea
            placeholder="Paste the text or claim you want to fact-check..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-32"
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-primary" />
            Image to Verify
          </h2>
          <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
            {image ? (
              <div className="space-y-2">
                <img
                  src={URL.createObjectURL(image)}
                  alt="Uploaded"
                  className="max-h-40 mx-auto rounded-md"
                />
                <p className="text-sm text-muted-foreground">{image.name}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setImage(null)}
                >
                  Remove
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Click to upload an image</p>
                  <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <Button asChild variant="outline">
                  <label htmlFor="image-upload" className="cursor-pointer">
                    Choose File
                  </label>
                </Button>
              </div>
            )}
          </div>
        </div>

        <Button
          onClick={simulateAnalysis}
          disabled={!canAnalyze || isAnalyzing}
          className="w-full"
          size="lg"
        >
          <Search className="w-5 h-5 mr-2" />
          {isAnalyzing ? "Analyzing..." : "Analyze Content"}
        </Button>
      </Card>

      {/* Progress */}
      {isAnalyzing && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Analyzing content...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground text-center">
              {progress < 40 ? "Checking text claims..." : 
               progress < 80 ? "Performing reverse image search..." : 
               "Generating credibility report..."}
            </p>
          </div>
        </Card>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Overall Verdict */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Credibility Assessment</h2>
              <Badge 
                variant={getVerdictColor(result.verdict) as "verified" | "suspicious" | "disproven" | "unknown"}
                className="px-4 py-2 text-base"
              >
                {getVerdictIcon(result.verdict)}
                <span className="ml-2 capitalize">{result.verdict}</span>
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Overall Score</p>
                <p className="text-3xl font-bold text-primary">{Math.round(result.overallScore)}%</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Text Credibility</p>
                <p className="text-3xl font-bold">{Math.round(result.textCredibility)}%</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Image Authenticity</p>
                <p className="text-3xl font-bold">{Math.round(result.imageCredibility)}%</p>
              </div>
            </div>
          </Card>

          {/* Text Analysis */}
          {result.textSources.length > 0 && (
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Text Analysis</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Claims Identified:</h4>
                  <ul className="space-y-1">
                    {result.textClaims.map((claim, i) => (
                      <li key={i} className="text-sm text-muted-foreground">• {claim}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Sources Found:</h4>
                  <div className="space-y-2">
                    {result.textSources.map((source, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-md">
                        <span className="font-medium">{source.title}</span>
                        <Badge variant={source.credible ? "default" : "destructive"}>
                          {source.credible ? "Credible" : "Unreliable"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Image Analysis */}
          {result.imageSources.length > 0 && (
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Image Analysis</h3>
              <div className="space-y-2">
                {result.imageSources.map((source, i) => (
                  <div key={i} className="p-3 bg-muted rounded-md">
                    <div className="font-medium">{source.title}</div>
                    <div className="text-sm text-muted-foreground">{source.description}</div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
      </div>
    </div>
  );
};