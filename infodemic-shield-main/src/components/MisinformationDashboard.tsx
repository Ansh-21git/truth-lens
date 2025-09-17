import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FactChecker } from "@/components/FactChecker";
import { VoiceFactChecker } from "@/components/VoiceFactChecker";
import { TrendsHeatmap } from "@/components/TrendsHeatmap";
import { CommunityVoting } from "@/components/CommunityVoting";
import { 
  Shield, 
  Mic, 
  TrendingUp, 
  Users, 
  Globe, 
  Camera, 
  MessageSquare, 
  Brain,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";

export const MisinformationDashboard = () => {
  const [activeTab, setActiveTab] = useState("analyze");

  const stats = {
    totalAnalyses: 12847,
    misinformationDetected: 3421,
    communitySaved: 89234,
    accuracyRate: 94.2
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Stats */}
      <div className="bg-gradient-to-r from-primary to-verified p-6 text-white">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Shield className="w-8 h-8" />
            Infodemic Shield
          </h1>
          <p className="text-lg opacity-90 mb-6">
            AI-Powered Misinformation Detection & Community Fact-Checking Platform
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white p-4 text-center">
              <Brain className="w-6 h-6 mx-auto mb-2" />
              <p className="text-2xl font-bold">{stats.totalAnalyses.toLocaleString()}</p>
              <p className="text-sm opacity-80">Total Analyses</p>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white p-4 text-center">
              <AlertTriangle className="w-6 h-6 mx-auto mb-2" />
              <p className="text-2xl font-bold">{stats.misinformationDetected.toLocaleString()}</p>
              <p className="text-sm opacity-80">Misinformation Detected</p>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white p-4 text-center">
              <Users className="w-6 h-6 mx-auto mb-2" />
              <p className="text-2xl font-bold">{stats.communitySaved.toLocaleString()}</p>
              <p className="text-sm opacity-80">People Protected</p>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white p-4 text-center">
              <CheckCircle2 className="w-6 h-6 mx-auto mb-2" />
              <p className="text-2xl font-bold">{stats.accuracyRate}%</p>
              <p className="text-sm opacity-80">Accuracy Rate</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="max-w-6xl mx-auto p-6 -mt-8 relative z-10">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full bg-white shadow-lg h-auto p-2">
            <TabsTrigger value="analyze" className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Camera className="w-5 h-5" />
              <span className="text-sm font-medium">Multimodal Analysis</span>
            </TabsTrigger>
            
            <TabsTrigger value="voice" className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Mic className="w-5 h-5" />
              <span className="text-sm font-medium">Voice Checker</span>
            </TabsTrigger>
            
            <TabsTrigger value="trends" className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-primary data-[state=active]:text-white">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Trends Heatmap</span>
            </TabsTrigger>
            
            <TabsTrigger value="community" className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Users className="w-5 h-5" />
              <span className="text-sm font-medium">Community Voting</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analyze">
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200">
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                  <Camera className="w-6 h-6 text-primary" />
                  Multimodal Fact-Checker
                </h2>
                <p className="text-muted-foreground mb-4">
                  Analyze text claims and images simultaneously with AI-powered verification and source attribution.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    Text claim verification
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    Reverse image search
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    Source credibility scoring
                  </div>
                </div>
              </Card>
              <FactChecker />
            </div>
          </TabsContent>

          <TabsContent value="voice">
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-green-200">
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                  <Mic className="w-6 h-6 text-primary" />
                  Voice-Based Fact Checker
                </h2>
                <p className="text-muted-foreground mb-4">
                  Speak claims in regional languages and get instant fact-checks with voice responses powered by AI.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-600" />
                    9 Indian languages supported
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-purple-600" />
                    Voice-to-voice responses
                  </div>
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-orange-600" />
                    Emotion & bias detection
                  </div>
                </div>
              </Card>
              <VoiceFactChecker />
            </div>
          </TabsContent>

          <TabsContent value="trends">
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-950 dark:to-pink-950 border-red-200">
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  Misinformation Trends & Heatmap
                </h2>
                <p className="text-muted-foreground mb-4">
                  Real-time monitoring of trending misinformation across regions and platforms with severity tracking.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    Real-time threat monitoring
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-600" />
                    Regional tracking
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    Engagement analytics
                  </div>
                </div>
              </Card>
              <TrendsHeatmap />
            </div>
          </TabsContent>

          <TabsContent value="community">
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-950 dark:to-violet-950 border-purple-200">
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                  <Users className="w-6 h-6 text-primary" />
                  Community Fact-Checking & Voting
                </h2>
                <p className="text-muted-foreground mb-4">
                  Crowd-sourced verification with community voting, flagging, and consensus-building for better accuracy.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    Community consensus
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    Trust score system
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    Content flagging
                  </div>
                </div>
              </Card>
              <CommunityVoting />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};