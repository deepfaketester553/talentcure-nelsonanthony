
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from 'lucide-react';
import CandidateCard from "@/components/CandidateCard";

interface PipelineStageProps {
  stage: {
    id: string;
    name: string;
    color: string;
    lightColor: string;
    textColor: string;
    badgeColor: string;
    icon: React.ComponentType<{ className?: string }>;
    emoji: string;
  };
  applications: any[];
  onDragStart: (e: React.DragEvent, application: any) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, stageId: string) => void;
  onEditCandidate: (candidate: any) => void;
  animationDelay?: string;
}

const PipelineStage = ({
  stage,
  applications,
  onDragStart,
  onDragOver,
  onDrop,
  onEditCandidate,
  animationDelay = '0ms'
}: PipelineStageProps) => {
  const StageIcon = stage.icon;

  return (
    <div
      className="flex flex-col animate-fade-in min-h-[500px]"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, stage.id)}
      style={{ animationDelay }}
    >
      {/* Stage Header */}
      <Card className={`${stage.lightColor} border-2 mb-4 sticky top-0 z-10`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`${stage.color} text-white p-2 rounded-lg shadow-sm`}>
                <StageIcon className="h-4 w-4" />
              </div>
              <div>
                <h3 className={`font-semibold text-sm ${stage.textColor} flex items-center gap-2`}>
                  <span>{stage.emoji}</span>
                  {stage.name}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {applications.length} candidate{applications.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <Badge className={`${stage.badgeColor} font-medium`}>
              {applications.length}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Candidates List */}
      <div className="flex-1 space-y-3 overflow-y-auto max-h-96">
        {applications.length > 0 ? (
          applications.map((application: any) => (
            <div
              key={application.id}
              className="cursor-move transform transition-all duration-200 hover:scale-105 hover:shadow-md"
              draggable
              onDragStart={(e) => onDragStart(e, application)}
            >
              <CandidateCard
                candidate={application.candidate}
                onEdit={onEditCandidate}
                showActions={true}
              />
            </div>
          ))
        ) : (
          <Card className="border-2 border-dashed border-gray-200 bg-gray-50">
            <CardContent className="text-center py-8">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="h-6 w-6 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500 font-medium">No candidates</p>
              <p className="text-xs text-gray-400 mt-1">
                Drag candidates here or add new ones
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PipelineStage;
