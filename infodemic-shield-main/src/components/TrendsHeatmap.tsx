import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, MapPin, AlertTriangle, Users, Clock, RefreshCw } from "lucide-react";

interface MisinformationTrend {
  id: string;
  claim: string;
  region: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  engagement: number;
  timeDetected: string;
  category: string;
  platforms: string[];
}

export const TrendsHeatmap = () => {
  const [trends, setTrends] = useState<MisinformationTrend[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadTrends();
  }, []);

  const loadTrends = async () => {
    setIsRefreshing(true);
    
    // Simulate API call for trending misinformation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockTrends: MisinformationTrend[] = [
      {
        id: '1',
        claim: 'गर्म पानी पीने से COVID ठीक हो जाता है',
        region: 'North India',
        severity: 'high',
        engagement: 45000,
        timeDetected: '2 hours ago',
        category: 'Health',
        platforms: ['WhatsApp', 'Facebook', 'Twitter']
      },
      {
        id: '2',
        claim: 'Fake vaccination certificates being sold',
        region: 'Mumbai',
        severity: 'critical',
        engagement: 78000,
        timeDetected: '4 hours ago',
        category: 'Health',
        platforms: ['Telegram', 'WhatsApp']
      },
      {
        id: '3',
        claim: 'Election results manipulated in Karnataka',
        region: 'South India',
        severity: 'medium',
        engagement: 23000,
        timeDetected: '6 hours ago',
        category: 'Politics',
        platforms: ['Twitter', 'Instagram']
      },
      {
        id: '4',
        claim: 'Aadhaar data leak exposes bank accounts',
        region: 'Pan India',
        severity: 'high',
        engagement: 67000,
        timeDetected: '8 hours ago',
        category: 'Privacy',
        platforms: ['WhatsApp', 'Facebook', 'Twitter']
      },
      {
        id: '5',
        claim: 'Rice contains plastic particles',
        region: 'East India',
        severity: 'medium',
        engagement: 34000,
        timeDetected: '12 hours ago',
        category: 'Food Safety',
        platforms: ['WhatsApp', 'YouTube']
      }
    ];

    setTrends(mockTrends);
    setIsRefreshing(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'unknown';
      case 'medium': return 'suspicious';
      case 'high': return 'disproven';
      case 'critical': return 'disproven';
      default: return 'unknown';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const formatEngagement = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" />
            Misinformation Heatmap
          </h2>
          <Button
            onClick={loadTrends}
            disabled={isRefreshing}
            variant="outline"
            size="sm"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4 text-center bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-red-600" />
            <p className="text-sm text-muted-foreground">Critical Alerts</p>
            <p className="text-2xl font-bold text-red-600">
              {trends.filter(t => t.severity === 'critical').length}
            </p>
          </Card>
          
          <Card className="p-4 text-center bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-orange-600" />
            <p className="text-sm text-muted-foreground">High Risk</p>
            <p className="text-2xl font-bold text-orange-600">
              {trends.filter(t => t.severity === 'high').length}
            </p>
          </Card>
          
          <Card className="p-4 text-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
            <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <p className="text-sm text-muted-foreground">Total Engagement</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatEngagement(trends.reduce((sum, t) => sum + t.engagement, 0))}
            </p>
          </Card>
          
          <Card className="p-4 text-center bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
            <MapPin className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <p className="text-sm text-muted-foreground">Active Regions</p>
            <p className="text-2xl font-bold text-green-600">
              {new Set(trends.map(t => t.region)).size}
            </p>
          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">🔥 Trending Misinformation</h3>
          
          {trends.map((trend) => (
            <Card key={trend.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getSeverityIcon(trend.severity)}</span>
                  <Badge 
                    variant={getSeverityColor(trend.severity) as any}
                    className="capitalize"
                  >
                    {trend.severity}
                  </Badge>
                  <Badge variant="outline">{trend.category}</Badge>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {trend.timeDetected}
                  </div>
                </div>
              </div>

              <h4 className="font-semibold text-lg mb-2">{trend.claim}</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Region:</p>
                  <p className="font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {trend.region}
                  </p>
                </div>
                
                <div>
                  <p className="text-muted-foreground">Engagement:</p>
                  <p className="font-medium flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {formatEngagement(trend.engagement)} interactions
                  </p>
                </div>
                
                <div>
                  <p className="text-muted-foreground">Platforms:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {trend.platforms.map((platform, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t flex justify-between items-center">
                <Button variant="outline" size="sm">
                  View Details
                </Button>
                <Button variant="default" size="sm">
                  Generate Counter-Narrative
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
};