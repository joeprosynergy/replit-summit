import React from "react";

interface MountainBandProps {
  leftText?: React.ReactNode;
  rightText?: React.ReactNode;
}

export function MountainSilhouetteSVG({ className = "w-[190px] h-[44px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 52L46 14L76 38L112 6L152 38L178 18L220 52H0Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M28 52L70 18L94 36L122 10L158 38L182 22L214 52H28Z"
        fill="currentColor"
        opacity="0.32"
      />
      {/* Stylized Summit shed peak */}
      <path
        d="M84 52V35L110 21L136 35V52H84Z"
        fill="currentColor"
      />
      <path
        d="M78 36L110 18L142 36"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MountainBand({
  leftText = (
    <>
      <span className="text-[#F07B5B]">FREE</span> DELIVERY &amp; SETUP WITHIN 50 MILES
    </>
  ),
  rightText = (
    <>
      <span className="text-[#F07B5B]">NO CREDIT CHECK</span> RTO •{" "}
      <span className="text-[#F07B5B]">UP TO 5-YEAR</span> WARRANTY
    </>
  ),
}: MountainBandProps) {
  return (
    <div className="bg-navy border-t-[3px] border-t-rust text-white overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-6 pt-3.5 md:pt-0">
          <div className="font-heading font-extrabold text-xs sm:text-[13px] tracking-[0.11em] uppercase text-center md:text-right py-1 md:py-3.5">
            {leftText}
          </div>
          <div className="hidden md:flex items-end justify-center self-end text-white/95">
            <MountainSilhouetteSVG className="w-[180px] h-[42px]" />
          </div>
          <div className="font-heading font-extrabold text-xs sm:text-[13px] tracking-[0.11em] uppercase text-center md:text-left pb-3.5 md:py-3.5">
            {rightText}
          </div>
        </div>
      </div>
    </div>
  );
}
