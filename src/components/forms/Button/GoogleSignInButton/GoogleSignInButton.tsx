import React from 'react';
import { Icon } from 'components/forms';

const GoogleSignInButton = ({ onClick }) => {
  return (
    <button
      type="button"
      className="inline-flex items-center px-3 bg-neutral-0 border border-neutral-40 rounded-lg h-10 w-[291px] transition-[background-color,border-color,box-shadow] duration-[218ms] cursor-pointer hover:border-neutral-80 hover:shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] focus:outline-none"
      onClick={onClick}
    >
      <Icon name="google-color" size={18} />
      <span className="text-neutral-80 font-roboto text-[14px] font-medium tracking-[0.25px] w-full">
        Continue with Google
      </span>
    </button>
  );
};

export default GoogleSignInButton;
