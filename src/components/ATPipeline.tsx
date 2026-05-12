
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye,
  ArrowRight,
  TrendingUp
} from "lucide-react";
import { useCandidates } from "@/hooks/useCandidates";
import { useState } from "react";

const ATPipeline = () => {
  const { data: candidates = [] } = useCandidates();
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const stages = [
    { 
      id: 'applied', 
      name: 'Applied', 
      color: 'bg-blue-100 text-blue-800',
      icon: Users,
      description: 'New applications received'
    },
    { 
      id: 'screening', 
      name: 'Screening', 
      color: 'bg-yellow-100 text-yellow-800',
      icon: Eye,
      description: 'Initial resume review'
    },
    { 
      id: 'interview', 
      name: 'Interview', 
      color: 'bg-purple-100 text-purple-800',
      icon: Clock,
      description: 'Interview scheduled/completed'
    },
    { 
      id: 'offer', 
      name: 'Offer', 
      color: 'bg-green-100 text-green-800',
      icon: CheckCircle,
      description: 'Offer extended'
    },
    { 
      id: 'hired', 
      name: 'Hired', 
      color: 'bg-emerald-100 text-emerald-800',
      icon: TrendingUp,
      description: 'Successfully hired'
    }
  ];

  const getCandidatesByStage = (stageId: string) => {
    return candidates.filter(candidate => candidate.status === stageId);
  };

  const getTotalCandidates = () => candidates.length;
  const getConversionRate = (fromStage: string, toStage: string) => {
    const fromCount = getCandidatesByStage(fromStage).length;
    const toCount = getCandidatesByStage(toStage).length;
    return fromCount > 0 ? Math.round((toCount / fromCount) * 100) : 0;
  };

  const getStageProgress = (stageId: string) => {
    const stageCount = getCandidatesByStage(stageId).length;
    const total = getTotalCandidates();
    return total > 0 ? (stageCount / total) * 100 : 0;
  };

  return (
    <Card className="healthcare-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Recruitment Pipeline
          </CardTitle>
          <div className="text-sm text-gray-600">
            {getTotalCandidates()} total candidates
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {getTotalCandidates() === 0 ? (
          <div className="text-center py-8">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No candidates in pipeline</h3>
            <p className="text-gray-600">Add candidates to see your recruitment pipeline</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Pipeline Overview */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {stages.map((stage, index) => {
                const stageCount = getCandidatesByStage(stage.id).length;
                const StageIcon = stage.icon;
                const progress = getStageProgress(stage.id);
                
                return (
                  <div key={stage.id} className="relative">
                    <Card 
                      className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                        selectedStage === stage.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedStage(selectedStage === stage.id ? null : stage.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <StageIcon className="h-5 w-5 text-gray-600" />
                          <Badge className={stage.color}>
                            {stageCount}
                          </Badge>
                        </div>
                        <h4 className="font-medium text-sm mb-1">{stage.name}</h4>
                        <p className="text-xs text-gray-600 mb-2">{stage.description}</p>
                        <Progress value={progress} className="h-2" />
                        <div className="text-xs text-gray-500 mt-1">
                          {progress.toFixed(1)}% of total
                        </div>
                      </CardContent>
                    </Card>
                    
                    {/* Arrow between stages */}
                    {index < stages.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                        <div className="bg-white rounded-full p-1 shadow-sm border">
                          <ArrowRight className="h-3 w-3 text-gray-400" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Conversion Rates */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {stages.slice(0, -1).map((stage, index) => {
                const nextStage = stages[index + 1];
                const conversionRate = getConversionRate(stage.id, nextStage.id);
                
                return (
                  <Card key={`conversion-${stage.id}`} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-3">
                      <div className="text-xs text-gray-600 mb-1">
                        {stage.name} → {nextStage.name}
                      </div>
                      <div className="text-lg font-semibold text-blue-600">
                        {conversionRate}%
                      </div>
                      <div className="text-xs text-gray-500">conversion rate</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Stage Details */}
            {selectedStage && (
              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-lg">
                      {stages.find(s => s.id === selectedStage)?.name} Stage Details
                    </h3>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setSelectedStage(null)}
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">
                        {getCandidatesByStage(selectedStage).length}
                      </div>
                      <div className="text-sm text-gray-600">candidates</div>
                    </div>
                    
                    <div>
                      <div className="text-2xl font-bold text-green-600">
                        {getStageProgress(selectedStage).toFixed(1)}%
                      </div>
                      <div className="text-sm text-gray-600">of total pipeline</div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Recent candidates:</div>
                      <div className="space-y-1">
                        {getCandidatesByStage(selectedStage).slice(0, 3).map(candidate => (
                          <div key={candidate.id} className="text-xs bg-white rounded px-2 py-1">
                            {candidate.first_name} {candidate.last_name}
                          </div>
                        ))}
                        {getCandidatesByStage(selectedStage).length > 3 && (
                          <div className="text-xs text-gray-500">
                            +{getCandidatesByStage(selectedStage).length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <div className="flex gap-2 pt-4 border-t">
              <Button variant="outline" size="sm">
                Export Pipeline Data
              </Button>
              <Button variant="outline" size="sm">
                View Analytics
              </Button>
              <Button variant="outline" size="sm">
                Manage Stages
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ATPipeline;
