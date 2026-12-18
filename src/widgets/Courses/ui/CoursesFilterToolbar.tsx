import { CourseFilterCategory } from "@/features/course/course-filter/model/course-filter.types";
import CourseCategories from "@/features/course/course-filter/ui/CourseCategories";
import { Search } from "@/shared/ui";
import './courseFilterToolbar.scss';

interface CoursesFilterToolbarProps {
  categoryCount: Record<CourseFilterCategory, number>;
  activeCategory: CourseFilterCategory;
  searchQuery: string;
  onFilterChange: (
    category: CourseFilterCategory,
    search: string
  ) => void;
  className?: string;
}

function CoursesFilterToolbar({
  categoryCount,
  onFilterChange,
  activeCategory,
  searchQuery,
  className = '',
}: CoursesFilterToolbarProps): React.JSX.Element {
  const coursesFilterToolbar = 'courses-filter-toolbar';

  function handleCategoryChange(
    category: CourseFilterCategory
  ): void {
    onFilterChange(category, searchQuery);
  }

  function handleSearchChange(search: string): void {
    onFilterChange(activeCategory, search);
  }

  return (
    <div className={`${coursesFilterToolbar} ${className}`}>
      <CourseCategories
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        categoryCounts={categoryCount}
      />

      <Search
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Search courses..."
      />
    </div>
  );
}

export default CoursesFilterToolbar;

