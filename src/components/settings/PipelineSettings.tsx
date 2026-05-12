
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, GripVertical, X } from 'lucide-react';
import { usePipelineStages, useUpdatePipelineStages } from '@/hooks/useSettings';
import SettingsLayout from './SettingsLayout';

const PipelineSettings = () => {
  const { data: stages, isLoading } = usePipelineStages();
  const updateStages = useUpdatePipelineStages();
  
  const [localStages, setLocalStages] = useState<any[]>([]);
  const [newStage, setNewStage] = useState({ name: '', color: '#3B82F6' });

  useEffect(() => {
    if (stages) {
      setLocalStages(stages);
    }
  }, [stages]);

  const handleAddStage = () => {
    if (!newStage.name.trim()) return;
    
    const stage = {
      name: newStage.name,
      color: newStage.color,
      order_index: localStages.length,
      is_default: false
    };
    
    setLocalStages([...localStages, stage]);
    setNewStage({ name: '', color: '#3B82F6' });
  };

  const handleRemoveStage = (index: number) => {
    const updatedStages = localStages.filter((_, i) => i !== index);
    setLocalStages(updatedStages.map((stage, idx) => ({ ...stage, order_index: idx })));
  };

  const handleSave = () => {
    updateStages.mutate(localStages);
  };

  if (isLoading) {
    return <div>Loading pipeline stages...</div>;
  }

  return (
    <SettingsLayout 
      title="Pipelines" 
      description="Define your recruitment pipeline stages"
    >
      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Current Pipeline</h3>
          <div className="space-y-2">
            {localStages.map((stage, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                <GripVertical className="h-4 w-4 text-gray-400" />
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: stage.color }}
                />
                <span className="flex-1 font-medium">{stage.name}</span>
                {stage.is_default && (
                  <Badge variant="secondary">Default</Badge>
                )}
                {!stage.is_default && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveStage(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Add New Stage</h3>
          <div className="flex space-x-3">
            <div className="flex-1">
              <Input
                value={newStage.name}
                onChange={(e) => setNewStage(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Stage name (e.g., Technical Interview)"
              />
            </div>
            <div className="w-20">
              <Input
                type="color"
                value={newStage.color}
                onChange={(e) => setNewStage(prev => ({ ...prev, color: e.target.value }))}
              />
            </div>
            <Button onClick={handleAddStage}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex justify-end">
          <Button 
            onClick={handleSave}
            disabled={updateStages.isPending}
            className="bg-gradient-healthcare hover:opacity-90"
          >
            {updateStages.isPending ? 'Saving...' : 'Save Pipeline'}
          </Button>
        </div>
      </div>
    </SettingsLayout>
  );
};

export default PipelineSettings;
