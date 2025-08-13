import React from 'react';
import { Button } from 'components/forms';
import { useProfile } from 'globals/hooks';
import { ProfileForm } from 'components/features';
import styles from './OnboardingStep.module.scss';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PROFILE_TYPES } from 'globals/constants/profile';

export default function ProfileSetupStep() {
  const { profile, isPending, updateProfile } = useProfile();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role');

  const handleNextClick = () => {
    if (!role || role === PROFILE_TYPES.member) {
      navigate('/team-view');
    } else {
      navigate('/onboarding/invite-members');
    }
  };
  return (
    <>
      <div className={styles.mainContainer}>
        <h2 className={styles.title}>Profile</h2>
        <div className={styles.profileForm}>
          <ProfileForm
            profile={profile}
            isPending={isPending}
            updateProfile={updateProfile}
          />
        </div>
      </div>
      <div className={styles.footer}>
        <div className={styles.footerContainer}>
          <Button variant="primary" size="large" onClick={handleNextClick}>
            Next
          </Button>
        </div>
      </div>
    </>
  );
}
