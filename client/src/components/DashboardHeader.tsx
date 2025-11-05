import { BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  totalStudents: number;
  filteredStudents: number;
  onResetFilters: () => void;
}

export default function DashboardHeader({ 
  totalStudents, 
  filteredStudents,
  onResetFilters 
}: DashboardHeaderProps) {
  const isFiltered = filteredStudents !== totalStudents;
  
  return (
    <div className="border-b bg-background">
      <div className="px-6 py-5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground" data-testid="dashboard-title">
                Student Performance Analytics
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                {isFiltered ? (
                  <>
                    Showing <span className="font-medium text-foreground">{filteredStudents}</span> of {totalStudents} students
                  </>
                ) : (
                  <>Analyzing <span className="font-medium text-foreground">{totalStudents}</span> students</>
                )}
              </p>
            </div>
          </div>
          {isFiltered && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={onResetFilters}
              data-testid="button-reset-filters"
            >
              Reset All Filters
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
