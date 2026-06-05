import React, { ChangeEvent, useRef } from 'react';
import { Avatar } from 'components';
import { Button } from 'components/forms';

interface ImageEditProps {
  photoPreview: string;
  onPhotoChange: (e: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  autoSubmitOnChange?: boolean;
}

const ImageEdit = ({ photoPreview, onPhotoChange, name }: ImageEditProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    fileInputRef.current?.click();
  };

  return (
    <div className="relative flex items-center justify-center border border-neutral-40 rounded-lg bg-neutral-15 w-[120px] h-[120px] mb-6 group">
      <div className="relative w-full h-full flex items-center justify-center">
        <Avatar
          src={photoPreview}
          name={name}
          className="w-full h-full bg-neutral-15 [&_span]:text-[64px]"
          iconClassName="w-8 h-8 fill-neutral-40"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-0 transition-opacity duration-200 ease rounded-lg group-hover:opacity-30" />
        <Button
          icon="RiEditLine"
          size="small"
          variant="secondary"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200 ease-in-out z-[2] group-hover:opacity-100"
          onClick={handleButtonClick}
        />
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onPhotoChange}
        className="hidden"
      />
    </div>
  );
};

export default ImageEdit;
