import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DoctorProfileClient from '@/components/DoctorProfileClient';
import { DOCTORS, getDoctorBySlug } from '@/lib/clinic-data';

interface DoctorProfilePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DOCTORS.map((doctor) => ({
    slug: doctor.slug,
  }));
}

export async function generateMetadata({
  params,
}: DoctorProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);

  if (!doctor) {
    return {
      title: 'Profil Dokter Tidak Ditemukan | Vida Medical Centre',
    };
  }

  return {
    title: `${doctor.name} — ${doctor.role} | Vida Medical Centre`,
    description: doctor.shortBio,
  };
}

export default async function DoctorProfilePage({ params }: DoctorProfilePageProps) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  const otherDoctors = DOCTORS.filter((item) => item.slug !== doctor.slug);

  return <DoctorProfileClient doctor={doctor} otherDoctors={otherDoctors} />;
}
