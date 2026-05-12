
import React, { useState } from 'react';
import { Search, Filter, ChevronDown, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface JobsFiltersImprovedProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  typeFilter: string;
  setTypeFilter: (value: string) => void;
}

const JobsFiltersImproved = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  typeFilter,
  setTypeFilter,
}: JobsFiltersImprovedProps) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Count active filters
  const activeFiltersCount = [
    searchTerm,
    statusFilter !== 'all' ? statusFilter : null,
    typeFilter !== 'all' ? typeFilter : null,
  ].filter(Boolean).length;

  const hasActiveFilters = activeFiltersCount > 0;

  const clearAllFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setTypeFilter('all');
  };

  return (
    <Card className="mb-6 shadow-sm border-gray-200">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Main search and quick filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search jobs by title, department, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                />
                {searchTerm && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40 h-11 border-gray-200">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40 h-11 border-gray-200">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full_time">Full Time</SelectItem>
                  <SelectItem value="part_time">Part Time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="travel">Travel</SelectItem>
                </SelectContent>
              </Select>

              {/* Advanced Filters Toggle */}
              <Collapsible open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
                <CollapsibleTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="h-11 border-gray-200 text-gray-700 relative"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                    {activeFiltersCount > 2 && (
                      <Badge 
                        variant="secondary" 
                        className="ml-2 bg-blue-100 text-blue-800 text-xs px-1 py-0"
                      >
                        {activeFiltersCount - 2}
                      </Badge>
                    )}
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </CollapsibleTrigger>
              </Collapsible>

              {hasActiveFilters && (
                <Button 
                  variant="ghost" 
                  onClick={clearAllFilters}
                  className="h-11 text-gray-600 hover:text-gray-900"
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear ({activeFiltersCount})
                </Button>
              )}
            </div>
          </div>

          {/* Advanced filters (collapsible) - Placeholder for future functionality */}
          <Collapsible open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
            <CollapsibleContent className="space-y-4 pt-4 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Department</Label>
                  <Select disabled>
                    <SelectTrigger className="border-gray-200 opacity-60">
                      <SelectValue placeholder="Coming Soon" />
                    </SelectTrigger>
                  </Select>
                  <p className="text-xs text-gray-500">Advanced filters coming soon</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Salary Range</Label>
                  <Select disabled>
                    <SelectTrigger className="border-gray-200 opacity-60">
                      <SelectValue placeholder="Coming Soon" />
                    </SelectTrigger>
                  </Select>
                  <p className="text-xs text-gray-500">Advanced filters coming soon</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Experience Level</Label>
                  <Select disabled>
                    <SelectTrigger className="border-gray-200 opacity-60">
                      <SelectValue placeholder="Coming Soon" />
                    </SelectTrigger>
                  </Select>
                  <p className="text-xs text-gray-500">Advanced filters coming soon</p>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobsFiltersImproved;
