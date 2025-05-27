import React from 'react';
import {
  RouterProvider,
  createBrowserRouter,
  redirect,
  Navigate,
} from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import LogInPage from 'pages/login/LogInPage';
import SingUpPage from 'pages/login/SignUpPage';

import LogInLayout from 'components/layout/LogInLayout/LogInLayout';
import ProtectedLayout from 'components/layout/ProtectedLayout/ProtectedLayout';
import OnboardingLayout from 'components/layout/OnboardingLayout/OnboardingLayout';

import OverviewPage from 'pages/teamView/overview/OverviewPage';
import Insights from 'pages/teamView/Insights';

import AgendaPage from 'pages/agenda/AgendaPage';
import FeedbackLoop from 'pages/FeedbackLoop';
import MembersPage from 'pages/settings/members/MembersPage';
import TeamsPage from 'pages/settings/teams/TeamsPage';
import NotFound from 'pages/NotFound';
import ToastNotifications from 'components/ToastNotifications/ToastNotifications';
import ProfilePage from './pages/profile/ProfilePage';
import ProfileSetupStep from 'pages/onboarding/ProfileSetupStep';
import InviteMembersStep from 'pages/onboarding/InviteMembersStep';
import MeetingsCostsPage from 'pages/meetingsCosts/MeetingsCostsPage';
import { authService } from 'globals/services/authService';
import { PROFILE_QUERY_KEY } from 'globals/hooks/useProfile';
import CheckAccess from 'components/features/CheckAccess';
import { PROFILE_TYPES } from 'globals/constants/profile';
import OrganizationPage from 'pages/organization/OrganizationPage';
import AnalyticsPage from 'pages/teamView/analytics/team/AnalyticsPage';
import PersonalAnalyticsPage from 'pages/teamView/analytics/personal/PersonalAnalyticsPage';
import HomePage from 'pages/home/HomePage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

const router = createBrowserRouter([
  {
    path: '/',
    loader: loginLoader,
    element: <LogInLayout />,
    children: [
      {
        path: 'login',
        element: <LogInPage />,
      },
      {
        path: 'signup',
        element: <SingUpPage />,
      },
    ],
  },
  {
    path: '/',
    loader: protectedLoader,
    errorElement: <NotFound />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="team-view" replace />,
          },
          {
            path: 'home',
            element: <HomePage />,
          },
          {
            path: 'organization',
            element: <OrganizationPage />,
          },
          {
            path: 'team-view',
            children: [
              {
                index: true,
                element: <Navigate to="analytics" replace />,
              },
              {
                path: 'analytics',
                element: <AnalyticsPage />,
              },
              {
                path: 'overview',
                element: <OverviewPage />,
              },
              {
                path: 'insights',
                element: <Insights />,
              },
            ],
          },
          {
            path: 'agenda',
            element: <AgendaPage />,
          },
          {
            path: 'feedback-loop',
            element: <FeedbackLoop />,
          },
          {
            path: 'personal-analytics',
            element: <PersonalAnalyticsPage />,
          },
          {
            path: 'settings',
            children: [
              {
                index: true,
                element: <Navigate to="members" replace />,
              },
              {
                path: 'members',
                element: <MembersPage />,
              },
              {
                path: 'teams',
                element: <TeamsPage />,
              },
              {
                path: 'departments',
                element: <h3>Departments</h3>,
              },
              {
                path: 'meetings-costs',
                element: (
                  <CheckAccess allowedProfileTypes={[PROFILE_TYPES.owner]}>
                    <MeetingsCostsPage />
                  </CheckAccess>
                ),
              },
              {
                path: 'profile',
                element: <ProfilePage />,
              },
            ],
          },
        ],
      },
      {
        path: 'onboarding',
        element: <OnboardingLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="profile" replace />,
          },
          {
            path: 'profile',
            element: <ProfileSetupStep />,
          },
          {
            path: 'invite-members',
            element: <InviteMembersStep />,
          },
        ],
      },
    ],
  },
]);

const App = (): JSX.Element => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ToastNotifications />
    </QueryClientProvider>
  );
};

async function loginLoader(): Promise<Response | null> {
  try {
    const profile = await authService.auth();
    queryClient.setQueryData(PROFILE_QUERY_KEY, profile);
    return redirect('/');
  } catch (error) {
    return null;
  }
}

async function protectedLoader(): Promise<Response | null> {
  try {
    const profile = await authService.auth();
    queryClient.setQueryData(PROFILE_QUERY_KEY, profile);
    return null;
  } catch (error) {
    return redirect('/login');
  }
}

export default App;
