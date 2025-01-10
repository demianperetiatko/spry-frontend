import React, { ChangeEvent, useRef } from 'react';
import Box from 'components/Box/Box';
import Avatar from 'components/Avatar/Avatar';
import Icon from 'components/forms/Icon';
import styles from './ImageEdit.module.scss';
import Button from 'components/forms/Button/Button';

interface ImageEditProps {
  photoPreview: string;
  onPhotoChange: (e: ChangeEvent<HTMLInputElement>) => void;
  autoSubmitOnChange?: boolean;
}

const ImageEdit: React.FC<ImageEditProps> = ({
  photoPreview,
  onPhotoChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    fileInputRef.current?.click();
  };

  return (
    <Box w={120} h={120} mb={24} className={styles.container}>
      <div className={styles.avatarWrapper}>
        <Avatar src={photoPreview} alt="Profile" size="xl" />
        <div className={styles.dimOverlay} />
        <Button
          icon="RiEditLine"
          size="small"
          type="secondary"
          className={styles.editButton}
          onClick={handleButtonClick}
        />
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onPhotoChange}
        className={styles.hiddenInput}
      />
    </Box>
  );
};

export default ImageEdit;
