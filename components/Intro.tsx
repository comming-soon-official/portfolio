'use client';

import { useEffect, useState } from 'react';
import HyperText from './ui/hyper-text';
import { GrLocation } from 'react-icons/gr';

export default function Intro() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Return null or loading state while client-side hydration is happening
  if (!isMounted) {
    return null; // or a loading skeleton
  }

  return (
    <div className="w-full flex flex-col-reverse lg:flex-row gap-14 justify-between items-center -z-10">
      <div className="flex flex-col gap-2 w-full lg:w-4/5">
        <div className="flex items-baseline gap-7">
          <HyperText
            className="text-4xl font-bold text-black dark:text-white"
            text="Hi! I'm Himal"
          />
          <p className="flex items-center gap-1">
            <GrLocation className="w-4 h-4" />
            <HyperText text="Vellore, Tamil Nadu" />
          </p>
        </div>
        <p className="text-base text-gray-800 dark:text-gray-300">
          Full-stack engineer with 5+ years of experience across fintech, AI/ML infrastructure, and
          consumer products. Currently building core lending systems at Bahi Khata, including LOS
          &amp; LMS integrations, multi-bureau credit risk analysis, and payment collections with UPI
          AutoPay and E-NACH. Strong foundation in cloud architecture, payments, and applied
          security, and co-founder of CyberKrypts, where we ship products like LiveHint.ai and
          WatchWithMe to real users.
        </p>
      </div>
    </div>
  );
}
