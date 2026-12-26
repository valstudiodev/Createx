import { Section } from '@/shared/primitives';
import '../styles/courseDetails.scss';
import { useParams } from 'react-router';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { fetchCourseById, fetchCourses } from '@/entities/course/model/courseThunk';
import { selectCourse, selectCourseError, selectCourseLoading, selectCourses, selectCoursesLoading, selectRecommendedCourses } from '@/entities/course/model/courseSelector';
import { SpinnerDefault } from '@/shared/ui';
import { ErrorMessage, WarningMessage } from '@/shared/ui/Messages';
import { CourseAboutWrap, RecommendedCourses } from '@/widgets/Course';
import CourseProgram from '@/widgets/CourseDetails/LessonsSection/ui/CourseProgram';
import TeacherDetailsCourse from '@/widgets/CourseDetails/TeacherDetailsSection/TeacherDetailsCourse';
import BenefitSection from '@/widgets/CourseDetails/BenefitSection/ui/BenefitSection';
import { FormSection } from '@/widgets';
import { Reviews } from '@/widgets/Reviews';
import HeroSectionDetails from '@/widgets/HeroSectionDetails/HeroSectionDetails';
import { useTranslation } from 'react-i18next';
import { DiscountSection } from '@/widgets/DiscountSection';
import LearningProcess from '@/widgets/CourseDetails/LearningProcess/ui/LearningProcess';

function CourseDetailsPage(): React.JSX.Element {
  const courseDetailsPage = 'course-details-page'

  const { id } = useParams<{ id: string }>()

  const { t } = useTranslation()

  const dispatch = useAppDispatch()

  const course = useAppSelector(selectCourse)
  const courses = useAppSelector(selectCourses)

  const courseLoading = useAppSelector(selectCourseLoading)
  const coursesLoading = useAppSelector(selectCoursesLoading)

  const error = useAppSelector(selectCourseError)

  const recommendedCourses = useAppSelector((state) =>
    selectRecommendedCourses(state, id ?? '')
  )

  useEffect(() => {
    if (!id) return

    dispatch(fetchCourseById({ courseId: id }))
    dispatch(fetchCourses())
  }, [dispatch, id]);

  useEffect(() => {
    if (courses.length === 0 && !coursesLoading) {
      dispatch(fetchCourses())
    }
  }, [dispatch, courses.length, coursesLoading]);

  if (courseLoading) {
    return (
      <div className={`${courseDetailsPage}__loading`}>
        <SpinnerDefault size='large' />
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message='Course not found.' />
  }

  if (!course) {
    return <WarningMessage message='Course not found.' />
  }

  return (
    <Section className={courseDetailsPage}>
      <HeroSectionDetails
        title={t('titles.userExperience')}
        label={t('labels.course')}
      />
      {/* <CourseAboutWrap course={course} /> */}
      {/* <TeacherDetailsCourse teacherId={course.teacherId} /> */}

      {/* <LearningProcess /> */}
      {/* <DiscountSection courseId={course.id} /> */}

      <BenefitSection />
      <CourseProgram items={course.details.courseProgram} />
      <Reviews />
      <FormSection type='course-registration' />
      <RecommendedCourses
        loading={coursesLoading}
        courses={recommendedCourses} />
    </Section >
  );
}

export default CourseDetailsPage;