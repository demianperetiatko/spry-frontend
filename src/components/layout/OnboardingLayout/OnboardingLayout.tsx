import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import { Button } from 'components/forms';
import Logo from 'assets/images/logo_image.svg?react';
const buttonMap = {
  '/onboarding/invite-members': {
    text: 'Back to previous step',
    link: '/onboarding/profile',
  },
  '/onboarding/profile': {
    text: 'Sign out',
    link: '/signup',
  },
};

const OnboardingLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { text, link } =
    buttonMap[location.pathname] || buttonMap['/onboarding/profile'];

  return (
    <div className="flex flex-col min-h-screen relative">
      <div className="flex items-center justify-between px-6 pt-6 pb-16">
        <Button
          className="absolute left-6"
          onClick={() => navigate(link)}
          variant="tertiary"
        >
          {text}
        </Button>
        <div className="mx-auto">
          <Logo />
        </div>
      </div>
      <Outlet />
    </div>
  );
};

export default OnboardingLayout;
