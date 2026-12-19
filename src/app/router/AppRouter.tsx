import { createBrowserRouter } from 'react-router-dom'
import { ProfileSettingsPage } from '../../features/settings/ProfileSettingsPage'
import { ChildCodePage } from '../../features/child/pages/ChildCodePage'
import { DashboardPage } from '../../features/dashboard/DashboardPage'
import { WorldDetailsPage } from '../../features/worlds/WorldDetailsPage'
import { WelcomePage } from '../../features/welcome/pages/WelcomePage'
import { AuthPage } from '../../features/auth/pages/AuthPage'
import { ChildProfileSetupPage } from '../../features/child/pages/ChildProfileSetupPage'
import { LoadingState } from '../../components/feedback/Feedback'
import { AssessmentFlow } from '../../features/assessment/AssessmentFlow'
import { AssessmentIntroPage } from '../../features/assessment/AssessmentIntroPage'
import { AssessmentQuestionsPage } from '../../features/assessment/AssessmentQuestionsPage'
import { AssessmentResultsPage } from '../../features/assessment/AssessmentResultsPage'

export const router = createBrowserRouter([
  ...(import.meta.env.DEV
    ? [
        {
          path: '/preview',
          HydrateFallback: LoadingState,
          lazy: () => import('../../preview/ComponentPreview'),
        },
      ]
    : []),
  {
    path: '/',
    element: <WelcomePage />,
  },
  { path: '/auth', element: <AuthPage /> },
  { path: '/child/setup', element: <ChildProfileSetupPage /> },
  { path: '/child/code', element: <ChildCodePage /> },
  { path: '/dashboard', element: <DashboardPage /> },
  { path: '/settings', element: <ProfileSettingsPage /> },
  { path: '/worlds/:worldId', element: <WorldDetailsPage /> },
  {
    path: '/assessment',
    element: <AssessmentFlow />,
    children: [
      { path: 'intro', element: <AssessmentIntroPage /> },
      { path: 'questions', element: <AssessmentQuestionsPage /> },
      { path: 'results', element: <AssessmentResultsPage /> },
    ],
  },
])
