
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Plus, Edit2, Trash2, Eye, Save, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useEmailTemplates, useCreateEmailTemplate, useUpdateEmailTemplate, useDeleteEmailTemplate, EmailTemplate } from '@/hooks/useEmailTemplates';
import MergeTagsPanel from './email-templates/MergeTagsPanel';

const EmailTemplatesPanel = () => {
  const { data: templates = [], isLoading } = useEmailTemplates();
  const createTemplate = useCreateEmailTemplate();
  const updateTemplate = useUpdateEmailTemplate();
  const deleteTemplate = useDeleteEmailTemplate();

  const [newTemplate, setNewTemplate] = useState({
    name: '',
    subject: '',
    body: ''
  });
  const [editingTemplate, setEditingTemplate] = useState<EmailTemplate | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<EmailTemplate | null>(null);

  const handleCreateTemplate = async () => {
    if (!newTemplate.name || !newTemplate.subject || !newTemplate.body) return;
    
    await createTemplate.mutateAsync(newTemplate);
    setNewTemplate({ name: '', subject: '', body: '' });
    setShowCreateDialog(false);
  };

  const handleUpdateTemplate = async () => {
    if (!editingTemplate) return;
    
    await updateTemplate.mutateAsync(editingTemplate);
    setEditingTemplate(null);
  };

  const handleDeleteTemplate = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      await deleteTemplate.mutateAsync(id);
    }
  };

  const insertMergeTag = (tag: string, isEditing = false) => {
    if (isEditing && editingTemplate) {
      setEditingTemplate({
        ...editingTemplate,
        body: editingTemplate.body + tag
      });
    } else {
      setNewTemplate(prev => ({
        ...prev,
        body: prev.body + tag
      }));
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-[#1E293B] flex items-center gap-2">
              <Mail className="h-5 w-5 text-[#3C88F6]" />
              Email Templates
            </h3>
            <p className="text-[#64748B] mt-1">Create and manage email templates with merge tags</p>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Email Template</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="template-name">Template Name</Label>
                    <Input
                      id="template-name"
                      placeholder="e.g., Interview Invitation"
                      value={newTemplate.name}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template-subject">Email Subject</Label>
                    <Input
                      id="template-subject"
                      placeholder="Use merge tags for dynamic content"
                      value={newTemplate.subject}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, subject: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template-body">Email Body</Label>
                    <Textarea
                      id="template-body"
                      placeholder="Write your email template here..."
                      className="min-h-[300px]"
                      value={newTemplate.body}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, body: e.target.value }))}
                    />
                  </div>
                </div>
                <MergeTagsPanel onInsertTag={(tag) => insertMergeTag(tag)} />
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
                <Button 
                  className="bg-[#3C88F6] hover:bg-[#3C88F6]/90"
                  onClick={handleCreateTemplate}
                  disabled={!newTemplate.name || !newTemplate.subject || !newTemplate.body}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Template
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4">
        {templates.map((template) => (
          <Card key={template.id} className="border-gray-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-[#1E293B]">{template.name}</CardTitle>
                <div className="flex gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0"
                    onClick={() => setPreviewTemplate(template)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0"
                    onClick={() => setEditingTemplate(template)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                    onClick={() => handleDeleteTemplate(template.id, template.name)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium text-[#64748B]">Subject: </span>
                  <span className="text-sm text-[#1E293B]">{template.subject}</span>
                </div>
                <div>
                  <span className="text-sm text-[#64748B]">Last modified: {new Date(template.updated_at).toLocaleDateString()}</span>
                </div>
                <div className="bg-gray-50 p-3 rounded text-sm text-[#64748B] max-h-20 overflow-hidden">
                  {template.body.substring(0, 200)}...
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {templates.length === 0 && (
        <div className="text-center py-12">
          <Mail className="h-12 w-12 text-[#64748B] mx-auto mb-4" />
          <h4 className="text-lg font-medium text-[#1E293B] mb-2">No email templates yet</h4>
          <p className="text-[#64748B] mb-4">Create your first email template to get started</p>
          <Button 
            className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white"
            onClick={() => setShowCreateDialog(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Template
          </Button>
        </div>
      )}

      {/* Edit Template Dialog */}
      <Dialog open={!!editingTemplate} onOpenChange={() => setEditingTemplate(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Email Template</DialogTitle>
          </DialogHeader>
          {editingTemplate && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 space-y-4">
                <div className="space-y-2">
                  <Label>Template Name</Label>
                  <Input
                    value={editingTemplate.name}
                    onChange={(e) => setEditingTemplate({...editingTemplate, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email Subject</Label>
                  <Input
                    value={editingTemplate.subject}
                    onChange={(e) => setEditingTemplate({...editingTemplate, subject: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email Body</Label>
                  <Textarea
                    className="min-h-[300px]"
                    value={editingTemplate.body}
                    onChange={(e) => setEditingTemplate({...editingTemplate, body: e.target.value})}
                  />
                </div>
              </div>
              <MergeTagsPanel onInsertTag={(tag) => insertMergeTag(tag, true)} />
            </div>
          )}
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setEditingTemplate(null)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              className="bg-[#3C88F6] hover:bg-[#3C88F6]/90"
              onClick={handleUpdateTemplate}
            >
              <Save className="h-4 w-4 mr-2" />
              Update Template
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Preview Template Dialog */}
      <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Preview: {previewTemplate?.name}</DialogTitle>
          </DialogHeader>
          {previewTemplate && (
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Subject:</Label>
                <div className="p-3 bg-gray-50 rounded border mt-1">
                  {previewTemplate.subject}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Body:</Label>
                <div className="p-3 bg-gray-50 rounded border mt-1 whitespace-pre-wrap max-h-96 overflow-y-auto">
                  {previewTemplate.body}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmailTemplatesPanel;
