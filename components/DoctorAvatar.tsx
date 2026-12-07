import React from 'react';
import Image from 'next/image';
import { Stethoscope } from 'lucide-react';
import type { DoctorProfile } from '@/lib/clinic-data';

interface DoctorAvatarProps {
  doctor: DoctorProfile;
  variant?: 'card' | 'profile';
}

export default function DoctorAvatar({ doctor, variant = 'card' }: DoctorAvatarProps) {
  if (doctor.image) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#EBF4FB] ${
          variant === 'profile' ? 'aspect-[4/5] rounded-2xl' : 'aspect-[4/3]'
        }`}
      >
        <Image
          src={doctor.image}
          alt={doctor.imageAlt ?? doctor.name}
          fill
          sizes={
            variant === 'profile'
              ? '(max-width: 1024px) 100vw, 340px'
              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
          }
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#EBF4FB] via-[#F4F9FD] to-[#DCECF9] flex flex-col items-center justify-center ${
        variant === 'profile'
          ? 'aspect-[4/4.2] rounded-2xl border border-[#0472B5]/12 p-6'
          : 'aspect-[4/3] border-b border-slate-100 p-5'
      }`}
    >
      {/* Subtle architectural rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-white/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -bottom-10 w-28 h-28 rounded-full bg-[#0472B5]/[0.06]"
      />

      {/* Top Tag */}
      <div className="relative z-10 w-full flex items-center justify-between gap-2 mb-auto">
        <span className="px-2.5 py-1 rounded-full bg-white/90 border border-[#0472B5]/15 text-[11px] font-medium text-[#0472B5] shadow-[0_1px_2px_rgba(11,37,69,0.03)]">
          {doctor.specialtyTag}
        </span>
        <span className="text-[11px] font-medium text-slate-500">
          {doctor.experienceYears}
        </span>
      </div>

      {/* Centered Medallion */}
      <div className="relative z-10 my-auto flex flex-col items-center">
        <div
          className={`rounded-full bg-white border border-[#0472B5]/20 shadow-[0_6px_18px_rgba(4,114,181,0.08)] flex items-center justify-center relative ${
            variant === 'profile' ? 'w-28 h-28' : 'w-20 h-20'
          }`}
        >
          <span
            className={`font-semibold tracking-tight text-[#0B2545] ${
              variant === 'profile' ? 'text-2xl' : 'text-xl'
            }`}
          >
            {doctor.initials}
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#0472B5] text-white flex items-center justify-center border-2 border-white"
          >
            <Stethoscope className="w-3.5 h-3.5" strokeWidth={1.75} />
          </span>
        </div>
      </div>

      {/* Bottom Credential Strip */}
      <div className="relative z-10 mt-auto pt-2 text-center">
        <span className="text-[11px] font-medium text-slate-500">
          {doctor.registrationLabel}
        </span>
      </div>
    </div>
  );
}
