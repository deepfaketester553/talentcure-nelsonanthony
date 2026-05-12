
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Users, MoreVertical, Upload, Zap, LayoutGrid, Table, Loader2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface CandidatesHeaderProps {
  candidateCount: number;
  viewMode: 'table' | 'cards';
  onViewModeChange: (mode: 'table' | 'cards') => void;
  onShowAddForm: () => void;
  onShowUploader: () => void;
  onShowGenerator: () => void;
  isGenerating?: boolean;
}

const CandidatesHeader = ({ 
  candidateCount, 
  viewMode, 
  onViewModeChange, 
  onShowAddForm,
  onShowUploader,
  onShowGenerator,
  isGenerating = false
}: CandidatesHeaderProps) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Users className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Candidates Directory</h1>
          </div>
          <div className="flex items-center gap-3 ml-11">
            <p className="text-gray-600">Manage your healthcare talent pipeline</p>
          </div>
          <div className="flex items-center gap-3 ml-11">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
              {candidateCount} healthcare professionals
            </Badge>
            <span className="text-gray-400">•</span>
            <span className="text-sm text-gray-600">Ready to hire</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('table')}
              className={viewMode === 'table' ? 'bg-white shadow-sm' : 'hover:bg-gray-50'}
            >
              <Table className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'cards' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('cards')}
              className={viewMode === 'cards' ? 'bg-white shadow-sm' : 'hover:bg-gray-50'}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>

          {/* More Options Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-gray-200">
                <MoreVertical className="h-4 w-4 mr-2" />
                More Options
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem onClick={onShowUploader}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Resume/CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onShowGenerator} disabled={isGenerating}>
                {isGenerating ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Zap className="h-4 w-4 mr-2" />
                )}
                {isGenerating ? 'Generating...' : 'Generate Sample Data'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button className="bg-gradient-healthcare hover:opacity-90" onClick={onShowAddForm}>
            <Plus className="h-4 w-4 mr-2" />
            Add Candidate
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CandidatesHeader;
