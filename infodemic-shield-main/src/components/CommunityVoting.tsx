import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ThumbsUp, ThumbsDown, Flag, Users, Eye, MessageCircle, Share } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CommunityPost {
  id: string;
  content: string;
  author: string;
  timestamp: string;
  votes: {
    credible: number;
    fake: number;
    unclear: number;
  };
  userVote?: 'credible' | 'fake' | 'unclear';
  flags: number;
  views: number;
  comments: number;
  category: string;
  communityVerdict: 'verified' | 'suspicious' | 'disproven' | 'unknown';
  trustScore: number;
}

export const CommunityVoting = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useState<CommunityPost[]>([
    {
      id: '1',
      content: 'Breaking: Scientists discover that drinking warm water can cure COVID-19. Share this to save lives!',
      author: 'Anonymous',
      timestamp: '2 hours ago',
      votes: { credible: 12, fake: 89, unclear: 15 },
      flags: 23,
      views: 1240,
      comments: 45,
      category: 'Health',
      communityVerdict: 'disproven',
      trustScore: 15
    },
    {
      id: '2',
      content: 'Government announces new policy for tax exemptions on electric vehicles starting next month.',
      author: 'NewsVerifier123',
      timestamp: '4 hours ago',
      votes: { credible: 78, fake: 8, unclear: 12 },
      flags: 2,
      views: 890,
      comments: 23,
      category: 'Policy',
      communityVerdict: 'verified',
      trustScore: 85
    },
    {
      id: '3',
      content: 'Video shows strange lights in the sky over Delhi last night. Aliens confirmed?',
      author: 'SkyWatcher',
      timestamp: '6 hours ago',
      votes: { credible: 34, fake: 45, unclear: 67 },
      flags: 8,
      views: 2340,
      comments: 89,
      category: 'Science',
      communityVerdict: 'suspicious',
      trustScore: 40
    }
  ]);

  const handleVote = (postId: string, voteType: 'credible' | 'fake' | 'unclear') => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newVotes = { ...post.votes };
        
        // Remove previous vote if exists
        if (post.userVote) {
          newVotes[post.userVote]--;
        }
        
        // Add new vote
        newVotes[voteType]++;
        
        // Calculate new trust score
        const totalVotes = newVotes.credible + newVotes.fake + newVotes.unclear;
        const trustScore = Math.round((newVotes.credible / totalVotes) * 100);
        
        // Determine verdict
        let verdict: 'verified' | 'suspicious' | 'disproven' | 'unknown' = 'unknown';
        if (trustScore >= 70) verdict = 'verified';
        else if (trustScore >= 40) verdict = 'suspicious';
        else verdict = 'disproven';
        
        return {
          ...post,
          votes: newVotes,
          userVote: voteType,
          trustScore,
          communityVerdict: verdict
        };
      }
      return post;
    }));

    toast({
      title: "Vote recorded",
      description: `Your vote has been added to the community consensus`,
    });
  };

  const handleFlag = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, flags: post.flags + 1 }
        : post
    ));

    toast({
      title: "Content flagged",
      description: "Thank you for helping maintain community standards",
    });
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'verified': return 'verified';
      case 'suspicious': return 'suspicious';
      case 'disproven': return 'disproven';
      default: return 'unknown';
    }
  };

  const getTrustColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold flex items-center gap-3 mb-6">
          <Users className="w-6 h-6 text-primary" />
          Community Fact-Checking
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="p-4 text-center">
            <ThumbsUp className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <p className="text-sm text-muted-foreground">Verified Claims</p>
            <p className="text-2xl font-bold text-green-600">
              {posts.filter(p => p.communityVerdict === 'verified').length}
            </p>
          </Card>
          
          <Card className="p-4 text-center">
            <ThumbsDown className="w-8 h-8 mx-auto mb-2 text-red-600" />
            <p className="text-sm text-muted-foreground">Debunked Claims</p>
            <p className="text-2xl font-bold text-red-600">
              {posts.filter(p => p.communityVerdict === 'disproven').length}
            </p>
          </Card>
          
          <Card className="p-4 text-center">
            <Flag className="w-8 h-8 mx-auto mb-2 text-orange-600" />
            <p className="text-sm text-muted-foreground">Total Flags</p>
            <p className="text-2xl font-bold text-orange-600">
              {posts.reduce((sum, p) => sum + p.flags, 0)}
            </p>
          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Recent Community Posts</h3>
          
          {posts.map((post) => (
            <Card key={post.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{post.category}</Badge>
                  <Badge variant={getVerdictColor(post.communityVerdict) as any}>
                    {post.communityVerdict}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  {post.timestamp}
                </div>
              </div>

              <p className="text-lg mb-4">{post.content}</p>
              
              <div className="space-y-4">
                {/* Trust Score */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Community Trust Score</span>
                    <span className={`font-bold ${getTrustColor(post.trustScore)}`}>
                      {post.trustScore}%
                    </span>
                  </div>
                  <Progress value={post.trustScore} className="h-2" />
                </div>

                {/* Voting Buttons */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    variant={post.userVote === 'credible' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleVote(post.id, 'credible')}
                    className="flex items-center gap-1"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    Credible ({post.votes.credible})
                  </Button>
                  
                  <Button
                    variant={post.userVote === 'fake' ? 'destructive' : 'outline'}
                    size="sm"
                    onClick={() => handleVote(post.id, 'fake')}
                    className="flex items-center gap-1"
                  >
                    <ThumbsDown className="w-4 h-4" />
                    Fake ({post.votes.fake})
                  </Button>
                  
                  <Button
                    variant={post.userVote === 'unclear' ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => handleVote(post.id, 'unclear')}
                    className="flex items-center gap-1"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Unclear ({post.votes.unclear})
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleFlag(post.id)}
                    className="flex items-center gap-1 ml-auto"
                  >
                    <Flag className="w-4 h-4" />
                    Flag ({post.flags})
                  </Button>
                </div>

                {/* Post Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground border-t pt-3">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {post.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    {post.comments} comments
                  </span>
                  <span>By {post.author}</span>
                  <Button variant="ghost" size="sm" className="ml-auto">
                    <Share className="w-4 h-4 mr-1" />
                    Share Fact-Check
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
};