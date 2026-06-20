import React from 'react';
import {
  createBrowserRouter,
  isRouteErrorResponse,
  Navigate,
  redirect,
  RouterProvider,
  useRouteError,
} from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import LogInPage from 'pages/login/LogInPage';
import SingUpPage from 'pages/login/SignUpPage';

import LogInLayout from 'components/layout/LogInLayout/LogInLayout';
import ProtectedLayout from 'components/layout/ProtectedLayout/ProtectedLayout';
import OnboardingLayout from 'components/layout/OnboardingLayout/OnboardingLayout';

import Insights from 'pages/teamView/Insights';

import FeedbackLoop from 'pages/FeedbackLoop';
import MembersPage from 'pages/settings/members/MembersPage';
import TeamsPage from 'pages/settings/teams/TeamsPage';
import NotFound from 'pages/NotFound';
import ErrorPage from 'pages/ErrorPage';
import ProfilePage from './pages/profile/ProfilePage';
import ProfileSetupStep from 'pages/onboarding/ProfileSetupStep';
import InviteMembersStep from 'pages/onboarding/InviteMembersStep';
import MeetingsCostsPage from 'pages/meetingsCosts/MeetingsCostsPage';
import InsightsSettingsPage from 'pages/settings/insights/InsightsSettingsPage';
import { authService } from 'globals/services/authService';
import { PROFILE_QUERY_KEY } from 'globals/hooks/useProfile';
import CheckAccess from 'components/features/CheckAccess';
import { PROFILE_TYPES } from 'globals/constants/profile';
import OrganizationPage from 'pages/organization/OrganizationPage';
import AnalyticsPage from 'pages/teamView/analytics/team/AnalyticsPage';
import PersonalAnalyticsPage from 'pages/teamView/analytics/personal/PersonalAnalyticsPage';
import HomePage from 'pages/home/HomePage';
import { userService } from 'globals/services/userService';
import { USER_QUERY_KEY } from 'globals/hooks/useUser';
import { SELECTED_ORG_KEY } from 'globals/hooks/useSelectedOrganizationId';
import { setGlobalOrganizationId } from 'globals/apiClient';

import * as amplitude from '@amplitude/unified';

const RouterErrorElement = (): JSX.Element => {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFound />;
  }

  return (
    <ErrorPage
      error={error as Error}
      resetErrorBoundary={() => window.location.reload()}
    />
  );
};

const MOCK_PROFILE = {
  id: 1,
  email: 'demo@spry.com',
  name: 'Demo User',
  photo_url: undefined,
  type: 'admin' as const,
  permissions: [],
};

const MOCK_ORG_ID = 'mock-org-1';

const MOCK_USER = {
  id: 'mock-user-1',
  email: 'demo@spry.com',
  name: 'Demo User',
  photo_url: '',
  organizations: [
    {
      id: MOCK_ORG_ID,
      organization_id: MOCK_ORG_ID,
      name: 'Demo Organization',
    },
  ],
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      throwOnError: (error: any) => error?.status >= 500,
    },
  },
});

const router = createBrowserRouter([
  {
    path: '/',
    loader: loginLoader,
    element: <LogInLayout />,
    hydrateFallbackElement: <></>,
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
    errorElement: <RouterErrorElement />,
    hydrateFallbackElement: <></>,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="home" replace />,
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
                path: 'insights',
                element: <Insights />,
              },
            ],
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
                path: 'meetings-costs',
                element: (
                  <CheckAccess allowedProfileTypes={[PROFILE_TYPES.admin]}>
                    <MeetingsCostsPage />
                  </CheckAccess>
                ),
              },
              {
                path: 'insights',
                element: <InsightsSettingsPage />,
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
  { path: '*', element: <NotFound /> },
]);

const App = (): JSX.Element => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
};

async function loginLoader(): Promise<Response | null> {
  try {
    const profile = await authService.auth();
    queryClient.setQueryData(PROFILE_QUERY_KEY, profile);
    if (profile?.id) amplitude.setUserId(String(profile?.id));
    return redirect('/');
  } catch (error) {
    return null;
  }
}

async function protectedLoader(): Promise<Response | null> {
  if (import.meta.env.VITE_MOCK_AUTH === 'true') {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
    try {
      const profile = await authService.auth();
      if (profile?.id) {
        queryClient.setQueryData(PROFILE_QUERY_KEY, profile);
        const userData = await userService.getUser();
        queryClient.setQueryData([USER_QUERY_KEY], userData);
        const orgs = userData?.organizations || [];
        const firstOrg = orgs[0] as any;
        const orgId = firstOrg?.organization_id || firstOrg?.id;
        if (orgId) {
          queryClient.setQueryData(SELECTED_ORG_KEY, orgId);
          setGlobalOrganizationId(orgId);
        }
        return null;
      }
    } catch (_) {}
    try {
      await fetch(`${apiUrl}/auth/demo/?email=alice@spry.demo`, {
        credentials: 'include',
        redirect: 'manual',
      });
      const profile = await authService.auth();
      if (profile?.id) {
        queryClient.setQueryData(PROFILE_QUERY_KEY, profile);
        const userData = await userService.getUser();
        queryClient.setQueryData([USER_QUERY_KEY], userData);
        const orgs = userData?.organizations || [];
        const firstOrg = orgs[0] as any;
        const orgId = firstOrg?.organization_id || firstOrg?.id;
        if (orgId) {
          queryClient.setQueryData(SELECTED_ORG_KEY, orgId);
          setGlobalOrganizationId(orgId);
        }
        return null;
      }
    } catch (_) {}
    return redirect(`${apiUrl}/auth/demo/?email=alice@spry.demo`);
  }
  try {
    const profile = await authService.auth();
    if (profile?.id) amplitude.setUserId(String(profile?.id));
    queryClient.setQueryData(PROFILE_QUERY_KEY, profile);

    try {
      const userData = await userService.getUser();
      const organizations = userData?.organizations || [];
      queryClient.setQueryData([USER_QUERY_KEY], userData);

      const savedOrgId = sessionStorage.getItem('selected_organization_id');
      let initialOrgId: string | undefined = undefined;

      if (savedOrgId) {
        const exists = organizations.some(
          (o: any) => (o.organization_id || o.id) === savedOrgId,
        );
        if (exists) initialOrgId = savedOrgId;
      }

      if (!initialOrgId && organizations.length > 0) {
        const firstOrg = organizations[0] as any;
        initialOrgId = firstOrg.organization_id || firstOrg.id;
      }

      if (initialOrgId) {
        queryClient.setQueryData(SELECTED_ORG_KEY, initialOrgId);
        setGlobalOrganizationId(initialOrgId);
      }
    } catch (e) {
      console.error('Error loading user data:', e);
    }

    return null;
  } catch (error) {
    return redirect('/login');
  }
}

export default App;
