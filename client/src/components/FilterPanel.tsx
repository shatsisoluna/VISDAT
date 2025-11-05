import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { FilterState } from "@shared/schema";

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
}

export default function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4 text-foreground">Filters</h2>
      </div>

      <Card className="p-4">
        <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-4">
          Demographics
        </h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Age Range</Label>
              <span className="text-xs text-muted-foreground">
                {filters.ageRange[0]} - {filters.ageRange[1]}
              </span>
            </div>
            <Slider
              value={filters.ageRange}
              onValueChange={(value) => onFilterChange({ ageRange: value as [number, number] })}
              min={17}
              max={24}
              step={1}
              data-testid="slider-age-range"
            />
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Gender</Label>
            <div className="space-y-2">
              {["Male", "Female", "Other"].map((gender) => (
                <div key={gender} className="flex items-center space-x-2">
                  <Checkbox
                    id={`gender-${gender}`}
                    checked={filters.genderFilter.includes(gender)}
                    onCheckedChange={(checked) => {
                      const newGenders = checked
                        ? [...filters.genderFilter, gender]
                        : filters.genderFilter.filter((g) => g !== gender);
                      onFilterChange({ genderFilter: newGenders });
                    }}
                    data-testid={`checkbox-gender-${gender.toLowerCase()}`}
                  />
                  <label
                    htmlFor={`gender-${gender}`}
                    className="text-sm cursor-pointer select-none"
                  >
                    {gender}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-4">
          Study Habits
        </h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Study Hours/Day</Label>
              <span className="text-xs text-muted-foreground">
                {filters.studyHoursRange[0].toFixed(1)} - {filters.studyHoursRange[1].toFixed(1)}
              </span>
            </div>
            <Slider
              value={filters.studyHoursRange}
              onValueChange={(value) => onFilterChange({ studyHoursRange: value as [number, number] })}
              min={0}
              max={8}
              step={0.5}
              data-testid="slider-study-hours"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Social Media Hours</Label>
              <span className="text-xs text-muted-foreground">
                {filters.socialMediaRange[0].toFixed(1)} - {filters.socialMediaRange[1].toFixed(1)}
              </span>
            </div>
            <Slider
              value={filters.socialMediaRange}
              onValueChange={(value) => onFilterChange({ socialMediaRange: value as [number, number] })}
              min={0}
              max={7}
              step={0.5}
              data-testid="slider-social-media"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Attendance %</Label>
              <span className="text-xs text-muted-foreground">
                {filters.attendanceRange[0].toFixed(0)}% - {filters.attendanceRange[1].toFixed(0)}%
              </span>
            </div>
            <Slider
              value={filters.attendanceRange}
              onValueChange={(value) => onFilterChange({ attendanceRange: value as [number, number] })}
              min={0}
              max={100}
              step={5}
              data-testid="slider-attendance"
            />
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-4">
          Health & Lifestyle
        </h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Sleep Hours</Label>
              <span className="text-xs text-muted-foreground">
                {filters.sleepHoursRange[0].toFixed(1)} - {filters.sleepHoursRange[1].toFixed(1)}
              </span>
            </div>
            <Slider
              value={filters.sleepHoursRange}
              onValueChange={(value) => onFilterChange({ sleepHoursRange: value as [number, number] })}
              min={3}
              max={10}
              step={0.5}
              data-testid="slider-sleep-hours"
            />
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Diet Quality</Label>
            <div className="space-y-2">
              {["Poor", "Fair", "Good"].map((quality) => (
                <div key={quality} className="flex items-center space-x-2">
                  <Checkbox
                    id={`diet-${quality}`}
                    checked={filters.dietQuality.includes(quality)}
                    onCheckedChange={(checked) => {
                      const newQualities = checked
                        ? [...filters.dietQuality, quality]
                        : filters.dietQuality.filter((q) => q !== quality);
                      onFilterChange({ dietQuality: newQualities });
                    }}
                    data-testid={`checkbox-diet-${quality.toLowerCase()}`}
                  />
                  <label
                    htmlFor={`diet-${quality}`}
                    className="text-sm cursor-pointer select-none"
                  >
                    {quality}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Exercise Frequency</Label>
              <span className="text-xs text-muted-foreground">
                {filters.exerciseRange[0]} - {filters.exerciseRange[1]} days/week
              </span>
            </div>
            <Slider
              value={filters.exerciseRange}
              onValueChange={(value) => onFilterChange({ exerciseRange: value as [number, number] })}
              min={0}
              max={7}
              step={1}
              data-testid="slider-exercise"
            />
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-4">
          Background
        </h3>
        
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium mb-3 block">Parental Education</Label>
            <div className="space-y-2">
              {["None", "High School", "Bachelor", "Master"].map((level) => (
                <div key={level} className="flex items-center space-x-2">
                  <Checkbox
                    id={`parental-${level}`}
                    checked={filters.parentalEducation.includes(level)}
                    onCheckedChange={(checked) => {
                      const newLevels = checked
                        ? [...filters.parentalEducation, level]
                        : filters.parentalEducation.filter((l) => l !== level);
                      onFilterChange({ parentalEducation: newLevels });
                    }}
                    data-testid={`checkbox-parental-${level.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                  <label
                    htmlFor={`parental-${level}`}
                    className="text-sm cursor-pointer select-none"
                  >
                    {level}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
