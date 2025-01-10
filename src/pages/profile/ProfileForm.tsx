import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Box, Column, Row, ImageEdit } from 'components';
import { Input, Button } from 'components/forms';
import { Profile } from 'globals/services/profileService';
import styles from './ProfileForm.module.scss';
type ProfileFormProps = {
  profile: FormInputs & { photo_url?: string };
  isLoading: boolean;
  updateProfile: (data: FormData) => Promise<Profile>;
};

type FormInputs = {
  name: string;
  email: string;
};

const ProfileForm = ({
  profile,
  isLoading,
  updateProfile,
}: ProfileFormProps) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { dirtyFields },
  } = useForm<FormInputs>({
    defaultValues: {
      name: '',
      email: '',
    },
  });
  const [photoPreview, setPhotoPreview] = React.useState<string>('');

  useEffect(() => {
    if (profile) {
      setValue('name', profile.name || '', { shouldDirty: false });
      setValue('email', profile.email || '', { shouldDirty: false });
      setPhotoPreview(profile.photo_url || '');
    }
  }, [profile, setValue]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        setPhotoPreview(reader.result as string);

        const formDataToSend = new FormData();
        formDataToSend.append('photo_file', file);
        formDataToSend.append('name', watch('name'));

        await updateProfile(formDataToSend);
        toast.success('Photo updated successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormInputs) => {
    const formDataToSend = new FormData();
    if (data.name) {
      formDataToSend.append('name', data.name);
    }
    await updateProfile(formDataToSend);
    if (dirtyFields.name) {
      toast.success('Name updated successfully');
    }
  };

  return (
    <div className={styles.profileForm}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <ImageEdit
          photoPreview={photoPreview}
          onPhotoChange={handlePhotoChange}
        />
        <Column gap={20}>
          <Row gap={12}>
            <Box w={290}>
              <Input
                type="text"
                label="Full name"
                {...register('name')}
                onChange={(value: string) =>
                  setValue('name', value, { shouldDirty: true })
                }
                value={watch('name')}
              />
            </Box>
            {dirtyFields.name && (
              <Box mt={21}>
                <Button
                  type="secondary"
                  disabled={isLoading}
                  onClick={handleSubmit(onSubmit)}
                >
                  Save
                </Button>
              </Box>
            )}
          </Row>

          <Input
            type="email"
            label="Email"
            {...register('email')}
            value={watch('email')}
            readOnly
          />
        </Column>
      </form>
    </div>
  );
};

export default ProfileForm;
