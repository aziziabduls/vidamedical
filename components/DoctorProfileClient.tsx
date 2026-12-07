'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  MessageCircle,
  Stethoscope,
} from 'lucide-react';
import CTABanner from '@/components/CTABanner';
import DoctorAvatar from '@/components/DoctorAvatar';
import { useBooking } from '@/components/BookingProvider';
import { CLINIC_CONTACT, type DoctorProfile } from '@/lib/clinic-data';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  TRANSITIONS,
  VIEWPORT_ONCE,
} from '@/lib/motion';

interface DoctorProfileClientProps {
  doctor: DoctorProfile;
  otherDoctors: DoctorProfile[];
}

export default function DoctorProfileClient({
  doctor,
  otherDoctors,
}: DoctorProfileClientProps) {
  const { openBooking } = useBooking();

  return (
    <main className="flex-1 bg-[#F6F9FC]">
      {/* Breadcrumb Bar */}
      <section className="bg-white border-b border-slate-200/80 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-[#0472B5] transition-colors">
              Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} />
            <Link href="/tentang-kami" className="hover:text-[#0472B5] transition-colors">
              Tentang Kami
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} />
            <Link
              href="/tentang-kami#tim-dokter"
              className="hover:text-[#0472B5] transition-colors"
            >
              Tim Dokter
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} />
            <span className="text-[#0B2545] font-medium">{doctor.name}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/tentang-kami#tim-dokter"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0472B5] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Kembali ke Daftar Dokter</span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF4FB] text-[#0472B5] text-xs font-medium">
              <Stethoscope className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{doctor.unit}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Profile Content */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Portrait & Quick Actions */}
            <motion.aside
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-[0_1px_2px_rgba(11,37,69,0.04)] space-y-5"
            >
              <DoctorAvatar doctor={doctor} variant="profile" />

              <div className="space-y-3 pt-1 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5 text-slate-600">
                  <MapPin className="w-4 h-4 text-[#0472B5] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{doctor.location}</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-600">
                  <Award className="w-4 h-4 text-[#0472B5] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>
                    {doctor.experienceYears} · {doctor.registrationLabel}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-600">
                  <Languages className="w-4 h-4 text-[#0472B5] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>Bahasa konsultasi: {doctor.languages.join(', ')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  transition={TRANSITIONS.fast}
                  type="button"
                  onClick={() => openBooking(doctor.bookingCategory, doctor.bookingOption)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0472B5] hover:bg-[#035c93] text-white font-medium text-sm shadow-xs transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" strokeWidth={1.5} />
                  <span>Buat Janji Konsultasi</span>
                </motion.button>

                <a
                  href={CLINIC_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 hover:border-[#0472B5]/40 hover:bg-[#F6F9FC] text-[#0B2545] font-medium text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#0472B5]" strokeWidth={1.5} />
                  <span>Tanya Jadwal via WhatsApp</span>
                </a>
              </div>
            </motion.aside>

            {/* Right Column: Detailed Doctor Information */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-8 space-y-6"
            >
              {/* Identity & Biography */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-[0_1px_2px_rgba(11,37,69,0.04)]">
                <div className="inline-flex items-center gap-3 text-xs font-medium text-[#0472B5] mb-2">
                  <span>Profil dokter</span>
                  <span className="w-10 h-px bg-[#0472B5]/35" aria-hidden="true" />
                </div>

                <h1 className="text-2xl sm:text-4xl font-semibold text-[#0B2545] tracking-[-0.02em] leading-tight">
                  {doctor.name}
                </h1>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-slate-600">
                  {doctor.role} · {doctor.unit}
                </p>

                <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">
                  <p className="text-sm sm:text-base text-[#0B2545] font-medium leading-relaxed">
                    {doctor.shortBio}
                  </p>
                  {doctor.bio.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Clinical Focus */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-[0_1px_2px_rgba(11,37,69,0.04)]">
                <h2 className="text-lg sm:text-xl font-semibold text-[#0B2545] tracking-tight mb-4">
                  Fokus Penanganan Klinis
                </h2>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {doctor.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F6F9FC] border border-slate-200/70 text-sm text-slate-700 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-[#0472B5] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Education & Schedule Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Education */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-[0_1px_2px_rgba(11,37,69,0.04)]">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="w-9 h-9 rounded-xl bg-[#EBF4FB] text-[#0472B5] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                    <h2 className="text-base sm:text-lg font-semibold text-[#0B2545]">
                      Pendidikan & Kredensial
                    </h2>
                  </div>

                  <ul className="space-y-4">
                    {doctor.education.map((edu) => (
                      <li
                        key={edu.degree}
                        className="pl-3.5 border-l-2 border-[#0472B5]/35"
                      >
                        <div className="text-sm font-semibold text-[#0B2545]">
                          {edu.degree}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600 mt-0.5">
                          {edu.institution}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Practice Schedule */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-[0_1px_2px_rgba(11,37,69,0.04)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="w-9 h-9 rounded-xl bg-[#EBF4FB] text-[#0472B5] flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" strokeWidth={1.5} />
                      </span>
                      <h2 className="text-base sm:text-lg font-semibold text-[#0B2545]">
                        Jadwal Praktik
                      </h2>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {doctor.schedule.map((slot) => (
                        <div
                          key={slot.day}
                          className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3 text-sm"
                        >
                          <div>
                            <div className="font-medium text-[#0B2545]">{slot.day}</div>
                            {slot.note && (
                              <div className="text-xs text-slate-500 mt-0.5">{slot.note}</div>
                            )}
                          </div>
                          <span className="font-mono tabular-nums text-xs sm:text-sm font-medium text-[#0472B5] shrink-0">
                            {slot.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                    Disarankan melakukan reservasi minimal H-1 untuk memastikan ketersediaan slot konsultasi.
                  </p>
                </div>
              </div>

              {/* Related Service Link Strip */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(11,37,69,0.04)]">
                <div>
                  <div className="text-xs font-medium text-[#0472B5]">Layanan terkait</div>
                  <div className="text-sm sm:text-base font-semibold text-[#0B2545] mt-0.5">
                    Jelajahi layanan medis yang ditangani di {doctor.unit}
                  </div>
                </div>
                <Link
                  href={doctor.relatedServiceHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0472B5]/35 text-[#0472B5] hover:bg-[#EBF4FB] font-medium text-sm transition-colors shrink-0 w-fit"
                >
                  <span>{doctor.relatedServiceLabel}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other Doctors */}
      {otherDoctors.length > 0 && (
        <section className="pb-10 sm:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#0B2545] tracking-tight">
                  Dokter Lainnya di Vida Medical Centre
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Kenali tim dokter spesialis dan dokter umum kami lainnya.
                </p>
              </div>
              <Link
                href="/tentang-kami#tim-dokter"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0472B5] hover:text-[#035c93] transition-colors shrink-0"
              >
                <span>Semua Dokter</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>

            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {otherDoctors.map((other) => (
                <motion.div key={other.slug} variants={staggerItemVariants} className="flex">
                  <Link
                    href={`/tentang-kami/dokter/${other.slug}`}
                    className="group w-full bg-white rounded-2xl border border-slate-200/80 p-5 shadow-[0_1px_2px_rgba(11,37,69,0.04)] hover:border-[#0472B5]/40 hover:shadow-[0_8px_24px_rgba(11,37,69,0.06)] transition-all flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#EBF4FB] border border-[#0472B5]/15 flex items-center justify-center shrink-0 text-sm font-semibold text-[#0472B5]">
                      {other.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-medium text-[#0472B5] truncate">
                        {other.specialtyTag}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-[#0B2545] group-hover:text-[#0472B5] transition-colors leading-snug mt-0.5">
                        {other.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {other.role}
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#0472B5]">
                        <span>Lihat Profil</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      <CTABanner />
    </main>
  );
}
