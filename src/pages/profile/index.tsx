import React, { useEffect, useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Box,
  Divider,
  Row,
  Column,
  ImageEdit,
  PageContainer,
} from 'components';
import { Input, Button } from 'components/forms';
import { useProfileStore } from '../../stores/profileStore';
import PageHeader from 'components/layout/PageHeader/PageHeader';

const ProfilePage = () => {
  const {
    profile,
    isLoading,
    error,
    fetchProfile,
    updateProfile,
    logout,
    deleteAccount,
  } = useProfileStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    photo_file: null as File | null,
  });
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [originalName, setOriginalName] = useState('');
  const [isPhotoDirty, setIsPhotoDirty] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        email: profile.email || '',
        photo_file: null,
      });
      setOriginalName(profile.name || '');
      setPhotoPreview(profile.photo_url || '');
    }
  }, [profile]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        setPhotoPreview(reader.result as string);
        setFormData((prev) => ({
          ...prev,
          photo_file: file,
        }));
        setIsPhotoDirty(true);

        const photoFormData = new FormData();
        photoFormData.append('photo_file', file);

        const success = await updateProfile(photoFormData);
        if (success) {
          toast.success('Photo updated successfully');
          setIsPhotoDirty(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    if (formData.name) {
      formDataToSend.append('name', formData.name);
    }

    const success = await updateProfile(formDataToSend);
    if (success) {
      if (isNameDirty) {
        toast.success('Name updated successfully');
        setOriginalName(formData.name);
      }
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    //TODO: enable when delete user with subscription discussed
    return;

    const success = await deleteAccount();
    if (success) {
      toast.success('Account deleted successfully');
      navigate('/login');
    }
  };

  const isNameDirty = formData.name !== originalName;

  return (
    <>
      <PageHeader title="Profile" />
      <PageContainer>
        <Box m={24} p={20} w={400} border>
          <form onSubmit={handleSubmit}>
            <ImageEdit
              photoPreview={photoPreview}
              onPhotoChange={handlePhotoChange}
            />
            <Column gap={20}>
              <Row gap={12}>
                <Box w={290}>
                  <Input
                    type="text"
                    name="name"
                    label="Full name"
                    value={formData.name}
                    onChange={(value: string) =>
                      setFormData({ ...formData, name: value })
                    }
                  />
                </Box>
                {isNameDirty && (
                  <Box mt={21}>
                    <Button
                      type="secondary"
                      disabled={isLoading}
                      onClick={handleSubmit}
                    >
                      Save
                    </Button>
                  </Box>
                )}
              </Row>

              <Input
                type="email"
                name="email"
                label="Email"
                value={formData.email}
                onChange={(value: string) =>
                  setFormData({ ...formData, email: value })
                }
                readOnly
              />
            </Column>
          </form>
          <Divider m={[20, -20, 20, -20]} />
          <Row gap={12}>
            <Button type="tertiary" onClick={handleLogout}>
              Logout
            </Button>
            <Button type="tertiary" color="error" onClick={handleDeleteAccount}>
              Delete Account
            </Button>
          </Row>
        </Box>
      </PageContainer>
    </>
  );
};

export default ProfilePage;
