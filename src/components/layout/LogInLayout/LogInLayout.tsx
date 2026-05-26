import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { RiArrowLeftLine, RiArrowRightLine } from '@remixicon/react';
import ToastNotifications from 'components/ToastNotifications/ToastNotifications';

const commentsData = [
  {
    bigText: '$37B',
    text: 'approximate cost that companies spend on meetings annually.',
    link: 'https://hbr.org/2018/02/how-to-fix-the-most-soul-crushing-meetings',
    name: 'Harvard Business Review',
  },
  {
    bigText: '252%',
    text: 'increase in meeting time for the typical employee since February 2020',
    link: 'https://www.microsoft.com/en-us/worklab/work-trend-index/great-expectations-making-hybrid-work-work',
    name: 'Microsoft report',
  },
  {
    bigText: '$25000',
    text: 'costs of the meeting time per employee, annually.',
    link: 'https://www.nytimes.com/2023/04/07/business/office-meetings-time.html',
    name: 'NY Times',
  },
];

const LogInLayout = (): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const handleRightClick = () => {
    setCurrentIndex((prevState) => (prevState + 1) % commentsData.length);
  };

  const handleLeftClick = () => {
    setCurrentIndex(
      (prevState) =>
        (prevState - 1 + commentsData.length) % commentsData.length,
    );
  };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-row relative">
      <div className="h-auto w-1/2 relative bg-[#140027] flex flex-col justify-center items-center">
        <div className="flex flex-row items-center justify-between p-8 w-full max-lg:flex-col max-lg:h-full">
          <div className="absolute right-[10%] top-[-50%] blur-[150px] border-158 border-transparent [border-image:linear-gradient(180deg,rgba(152,103,228,0.45)_0%,rgba(255,188,5,0.45)_100%)_1]" />
          <div
            className="w-10 h-10 flex justify-center items-center rounded-lg border border-white/40 text-neutral-15 transition-[border-color,color] duration-300 cursor-pointer select-none hover:text-white/80 hover:border-white/80"
            onClick={handleLeftClick}
          >
            <RiArrowLeftLine size={18} />
          </div>
          <div className="flex flex-col items-center justify-center w-116">
            <div className="font-[SharpGrotesk-Medium20,Inter,sans-serif] text-[64px] tracking-[0.03em] text-neutral-0 font-medium leading-20.5">
              {commentsData[currentIndex].bigText}
            </div>
            <div className="text-center font-normal text-[18px] leading-7 font-inter text-neutral-0 mt-2 tracking-[0.01em]">
              {commentsData[currentIndex].text}
            </div>
            <a
              className="no-underline text-[14px] leading-5.25 text-neutral-0! mr-2 flex items-center mt-4 hover:text-[#ffcf40] [&_svg]:ml-2"
              href={commentsData[currentIndex].link}
              target="_blank"
              rel="noreferrer"
            >
              {commentsData[currentIndex].name}
              <RiArrowRightLine size={18} />
            </a>
          </div>
          <div
            className="w-10 h-10 flex justify-center items-center rounded-lg border border-white/40 text-neutral-15 transition-[border-color,color] duration-300 cursor-pointer select-none hover:text-white/80 hover:border-white/80"
            onClick={handleRightClick}
          >
            <RiArrowRightLine size={18} />
          </div>
          <div className="absolute left-[-10%] bottom-[-30%] blur-[150px] border-158 border-transparent [border-image:linear-gradient(180deg,rgba(152,103,228,0.45)_0%,rgba(255,188,5,0.45)_100%)_1]" />
        </div>
      </div>
      <div className="w-1/2 overflow-hidden flex justify-center items-center h-auto">
        <Outlet />
      </div>
      <ToastNotifications />
    </div>
  );
};

export default LogInLayout;
