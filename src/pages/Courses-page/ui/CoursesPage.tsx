import '../styles/coursesPage.scss';
// import CourseList from '@/widgets/Course/CourseList/CourseList';
import { Reviews } from '@/widgets/Reviews';
import SertificateSection from '@/widgets/SertificateSection/ui/SertificateSection';
import { SubscribeSection } from '@/widgets';
import CoursesSection from '@/widgets/Course/CoursesSection/CoursesSection';
// import CourseGridRectangle from '@/entities/course/ui/CourseGridRectangle/CourseGridRectangle';

function CoursesPage(): React.JSX.Element {
  const coursesPage = 'courses-page'

  return (
    <div className={`${coursesPage}`}>
      <CoursesSection />
      <Reviews />
      <SertificateSection />
      <SubscribeSection />
    </div>
  );
}

export default CoursesPage;