
import { Plus, Briefcase, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface EmptyJobsStateProps {
  hasFilters: boolean;
}

const EmptyJobsState = ({ hasFilters }: EmptyJobsStateProps) => {
  if (hasFilters) {
    return (
      <Card className="shadow-sm border-0 bg-white">
        <div className="flex flex-col items-center justify-center py-16 px-6">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs match your filters</h3>
          <p className="text-gray-600 text-center max-w-md mb-6">
            Try adjusting your search criteria or clear the filters to see all jobs.
          </p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Clear Filters
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm border-0 bg-white">
      <div className="flex flex-col items-center justify-center py-20 px-6">
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
          <Briefcase className="h-10 w-10 text-blue-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">You don't have any jobs yet</h3>
        <p className="text-gray-600 text-center max-w-md mb-8">
          Start by posting a new job to begin attracting top healthcare talent to your organization.
        </p>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium">
          <Plus className="h-4 w-4 mr-2" />
          Post Your First Job
        </Button>
      </div>
    </Card>
  );
};

export default EmptyJobsState;
