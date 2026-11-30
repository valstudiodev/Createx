import { Suspense } from "react";
import {
  LazyAboutPage,
  LazyAdminCoursesPage,
  LazyAdminDashboard,
  LazyAdminEvents,
  LazyAdminLayout,
  LazyAdminPosts,
  LazyBlogPage,
  LazyContactsPage,
  LazyCourseDetailsPage,
  LazyCoursesPage,
  LazyEventDetailsPage,
  LazyEventsPage,
  LazyHomePage,
  LazyPage404,
  LazyRootLayout,
  LazySinglePostPage
} from "./lazy-pages";
import { createBrowserRouter } from "react-router";
import MainLayout from "@/widgets/MainLayout/ui/MainLayout";
import ErrorPage from "@/pages/ErrorPage/ui/ErrorPage";
import { routeMap } from "./routeMap";
import { AppRoute } from "@/widgets/MainMenu/model/mainMenuTypes";
import ProtectedRoute from "@/widgets/Auth/ProtectedRoute/ProtectedRoute";
import RootLayout from "@/widgets/RootLayout/ui/RootLayout";


export const routes: AppRoute[] = [
  {
    Component: RootLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            id: 'home-page',
            element: (
              <Suspense >
                <LazyHomePage />
              </Suspense >
            ),
            meta: {
              isInMenu: false,
              title: 'navigation.home',
            }
          },
          {
            path: routeMap.about.path,
            id: 'about-page',
            element: (
              <Suspense>
                <LazyAboutPage />
              </Suspense>
            ),
            meta: {
              isInMenu: true,
              title: 'navigation.about'
            }
          },
          {
            path: routeMap.courses.path,
            id: 'courses-page',
            element: (
              <Suspense>
                <LazyCoursesPage />
              </Suspense>
            ),
            meta: {
              isInMenu: true,
              title: 'navigation.courses'
            },
          },
          {
            path: routeMap.events.path,
            id: 'events-page',
            element: (
              <Suspense>
                <LazyEventsPage />
              </Suspense>
            ),
            meta: {
              isInMenu: true,
              title: 'navigation.events'
            },
          },
          {
            path: routeMap.blog.path,
            id: 'blog-page',
            element: (
              <Suspense>
                <LazyBlogPage />
              </Suspense>
            ),
            meta: {
              isInMenu: true,
              title: 'navigation.blog'
            },
          },
          {
            path: routeMap.contacts.path,
            id: 'contacts-page',
            element: (
              <Suspense>
                <LazyContactsPage />
              </Suspense>
            ),
            meta: {
              isInMenu: true,
              title: 'navigation.contacts'
            }
          },
          {
            path: routeMap.singlePost.path,
            id: 'single-post',
            element: (
              <Suspense>
                <LazySinglePostPage />
              </Suspense>
            )
          },
          {
            path: routeMap.eventDetails.path,
            id: 'events-details',
            element: (
              <Suspense>
                <LazyEventDetailsPage />
              </Suspense>
            )
          },
          {
            path: routeMap.courseDetails.path,
            id: 'course-details',
            element: (
              <Suspense>
                <LazyCourseDetailsPage />
              </Suspense>
            )
          },
          {
            path: '*',
            element: (
              <Suspense>
                <LazyPage404 />
              </Suspense>
            ),
            meta: {
              id: 'page-404'
            }
          }
        ]
      },
      {
        path: 'admin',
        id: 'admin',
        element: (
          <ProtectedRoute requiresAuth allowedRoles={['admin']}>
            <Suspense>
              <LazyAdminLayout />
            </Suspense>
          </ProtectedRoute>
        ),
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            id: 'admin-dashboard',
            element: (
              <Suspense>
                <LazyAdminDashboard />
              </Suspense>
            ),
          },
          {
            path: 'courses',
            id: 'admin-courses',
            element: (
              <Suspense>
                <LazyAdminCoursesPage />
              </Suspense>
            ),
          },
          {
            path: 'posts',
            id: 'admin-posts',
            element: (
              <Suspense>
                <LazyAdminPosts />
              </Suspense>
            ),
          },
          {
            path: 'events',
            id: 'admin-events',
            element: (
              <Suspense>
                <LazyAdminEvents />
              </Suspense>
            ),
          }
        ]
      }
    ]
  }
]

const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL.replace(/\/$/, ''),
})

export default router