import React from 'react';
import { ASSETS } from '../../constants/siteData';

export const MossDivider: React.FC = () => {
  return (
    <div className="w-full bg-brand-gray pt-10 md:pt-14 overflow-hidden select-none">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 flex justify-center">
        <img
          src={ASSETS.mossDivider}
          alt="Moss-covered botanical branch spanning above services section"
          referrerPolicy="no-referrer"
          className="w-full max-w-[1080px] h-auto object-contain object-bottom block align-bottom"
          loading="lazy"
        />
      </div>
    </div>
  );
};
