'use client';

import React, { useState, useRef } from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  ShieldCheck,
  CheckCircle2,
  Star,
  ChevronDown,
  Phone,
  MapPin,
  Mail,
  Calendar,
  Clock,
  Check,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  ExternalLink,
} from 'lucide-react';

import heroExactAngle from '@/src/assets/images/hero_exact_angle_1797169433531.jpg';
import serviceImplant3d from '@/src/assets/images/service_implant_3d_1797169434653.jpg';
import serviceBraces from '@/src/assets/images/service_braces_1797168537019.jpg';
import serviceWhitening3d from '@/src/assets/images/service_whitening_3d_1797169434686.jpg';
import serviceFillings3d from '@/src/assets/images/service_fillings_3d_1797169435333.jpg';
import serviceGeneral3d from '@/src/assets/images/service_general_3d_1797169436037.jpg';
import finalToothGlow3d from '@/src/assets/images/final_tooth_glow_3d_1797169436079.jpg';

import clinicReception from '@/src/assets/images/clinic_reception_1797168535393.jpg';
import clinicDentalChair from '@/src/assets/images/clinic_dental_chair_1797168535091.jpg';
import galleryDentistCare from '@/src/assets/images/gallery_dentist_care_1797168536102.jpg';
import gallerySterileTools from '@/src/assets/images/gallery_sterile_tools_1797168926642.jpg';
import promoThumbsUpMan from '@/src/assets/images/promo_thumbs_up_man_1797168536317.jpg';
import avatarSarah from '@/src/assets/images/avatar_sarah_1797168928009.jpg';
import avatarJames from '@/src/assets/images/avatar_james_1797168927156.jpg';
import avatarAmina from '@/src/assets/images/avatar_amina_1797168928989.jpg';

import {
  BrandToothEmblem,
  AwaitsCalligraphy,
  ToothTrustSolidIcon,
  ClinicianTrustSolidIcon,
  ExperienceLaurelBadge,
  ClinicMapArtwork,
  LeafAccent,
} from './ClinicArtwork';

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  duration: string;
  highlight: string;
  image: StaticImageData;
  isPhoto?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'implants',
    title: 'Dental Implants',
    shortDesc: 'Permanent, natural-looking titanium tooth replacements engineered for lifelong bite stability.',
    duration: '60–90 min',
    highlight: '3D-guided precision placement',
    image: serviceImplant3d,
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics (Braces)',
    shortDesc: 'Modern low-profile brackets and clear aligner systems tailored for harmonious jaw alignment.',
    duration: '45 min consult',
    highlight: 'Digital smile simulation included',
    image: serviceBraces,
    isPhoto: true,
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    shortDesc: 'Enamel-safe clinical LED whitening that lifts deep stains up to 6 shades in a single visit.',
    duration: '45 min',
    highlight: 'Zero-sensitivity desensitizing gel',
    image: serviceWhitening3d,
  },
  {
    id: 'fillings',
    title: 'Fillings & Restorations',
    shortDesc: 'Seamless tooth-colored composite restorations and inlays that rebuild strength invisibly.',
    duration: '30–45 min',
    highlight: 'Mercury-free biocompatible resin',
    image: serviceFillings3d,
  },
  {
    id: 'general',
    title: 'General Dentistry',
    shortDesc: 'Comprehensive ultrasonic cleanings, digital low-dose X-rays, and gentle preventive exams.',
    duration: '40 min',
    highlight: 'Ideal for 6-month checkups',
    image: serviceGeneral3d,
  },
];

const TESTIMONIAL_PAGES = [
  [
    {
      name: 'Sarah M.',
      photo: avatarSarah,
      objectPos: 'object-top scale-105',
      quote: '“Amazing clinic! The staff are so kind and professional.”',
    },
    {
      name: 'James K.',
      photo: avatarJames,
      objectPos: 'object-top scale-105',
      quote: '“Best dental care I’ve ever had. Highly recommended!”',
    },
    {
      name: 'Amina R.',
      photo: avatarAmina,
      objectPos: 'object-[50%_14%] scale-[1.32]',
      quote: '“A clean, modern clinic with outstanding service.”',
    },
  ],
  [
    {
      name: 'Daniel T.',
      photo: promoThumbsUpMan,
      objectPos: 'object-top scale-110',
      quote: '“Painless whitening and crystal-clear pricing before any procedure.”',
    },
    {
      name: 'Claire V.',
      photo: avatarSarah,
      objectPos: 'object-top scale-105',
      quote: '“My kids actually look forward to checkups here. So gentle!”',
    },
    {
      name: 'Nadia H.',
      photo: avatarAmina,
      objectPos: 'object-[50%_14%] scale-[1.32]',
      quote: '“Same-day emergency repair saved my weekend. Forever grateful.”',
    },
  ],
  [
    {
      name: 'Omar S.',
      photo: avatarJames,
      objectPos: 'object-top scale-105',
      quote: '“The 3D implant scan took minutes and recovery was effortless.”',
    },
    {
      name: 'Hannah L.',
      photo: avatarSarah,
      objectPos: 'object-top scale-105',
      quote: '“Spotless suites, calming music, and attentive doctors.”',
    },
    {
      name: 'Marcus B.',
      photo: promoThumbsUpMan,
      objectPos: 'object-top scale-110',
      quote: '“My braces journey finished ahead of schedule with great results.”',
    },
  ],
];

const FAQ_ITEMS = [
  {
    q: 'Is the consultation free?',
    a: 'Yes! New patients receive a complimentary initial smile assessment and treatment roadmap with transparent pricing before any procedure begins.',
  },
  {
    q: 'Do you accept insurance?',
    a: 'We accept most major PPO dental insurance plans and handle all claim submissions on your behalf, plus offer flexible 0% monthly payment plans.',
  },
  {
    q: 'How long does a treatment take?',
    a: 'Routine cleanings and whitening take 40–45 minutes. Comprehensive orthodontic or implant timelines are mapped out digitally during your first visit.',
  },
  {
    q: 'Are your treatments painful?',
    a: 'Patient comfort is our hallmark. We use computerized gentle numbing, topical soothing gels, and minimally invasive laser and ultrasonic tools.',
  },
];

const GALLERY_ITEMS: { id: string; title: string; image: StaticImageData; className?: string }[] = [
  {
    id: 'reception',
    title: 'BrightSmile Reception Lounge',
    image: clinicReception,
    className: 'object-[46%_48%]',
  },
  {
    id: 'chair',
    title: 'Modern Treatment Suite',
    image: clinicDentalChair,
    className: 'object-center',
  },
  {
    id: 'tray',
    title: 'Hospital-Grade Sterilization',
    image: gallerySterileTools,
    className: 'object-center',
  },
  {
    id: 'smile',
    title: 'Confident Patient Outcomes',
    image: avatarSarah,
    className: 'object-top',
  },
  {
    id: 'dentist',
    title: 'Dedicated Specialist Care',
    image: galleryDentistCare,
    className: 'object-[68%_25%]',
  },
];

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center px-2">
      <div className="flex items-center justify-center gap-3">
        <span className="h-[1.5px] flex-1 max-w-[48px] bg-gradient-to-r from-transparent to-[#DDB456]" />
        <h2 className="font-display text-[21.5px] font-bold text-[#0F2442] tracking-[-0.015em] leading-tight text-balance">
          {title}
        </h2>
        <span className="h-[1.5px] flex-1 max-w-[48px] bg-gradient-to-l from-transparent to-[#DDB456]" />
      </div>
      <p className="mt-1 text-[12px] font-medium text-[#4D637E] leading-snug">{subtitle}</p>
    </div>
  );
}

export default function BrightSmileLanding() {
  const topRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('General Dentistry');
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceItem | null>(null);
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [infoModal, setInfoModal] = useState<'map' | 'privacy' | 'terms' | null>(null);

  const [fullName, setFullName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-12-18');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [formError, setFormError] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const openBooking = (serviceName?: string) => {
    if (serviceName) setSelectedService(serviceName);
    setBookingConfirmed(false);
    setFormError('');
    setActiveServiceDetail(null);
    setBookingOpen(true);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || contactPhone.trim().length < 6) {
      setFormError('Please enter your full name and a valid phone number or email.');
      return;
    }
    setFormError('');
    setBookingConfirmed(true);
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#DFECFA] via-[#F2F7FE] to-[#D4E6FA] sm:py-6 flex justify-center items-start">
      {/* Exact Mobile Format Canvas */}
      <div
        ref={topRef}
        className="relative w-full max-w-[430px] bg-white sm:rounded-[38px] sm:shadow-[0_32px_90px_-18px_rgba(7,26,61,0.26)] sm:border-[1.5px] sm:border-white overflow-hidden"
      >
        {/* ======================== HERO & FLOATING HEADER ======================== */}
        <header className="relative bg-white">
          {/* Floating Transparent Navbar */}
          <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-4 pt-3.5 pb-6 bg-gradient-to-b from-[#EDF5FE]/90 via-[#EDF5FE]/40 to-transparent">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B66E4] rounded-xl"
            >
              <BrandToothEmblem variant="light" size={38} />
              <div className="leading-tight">
                <div className="text-[15.5px] font-bold tracking-tight text-[#0F2442]">BrightSmile</div>
                <div className="text-[11px] font-semibold text-[#2E4A6D] -mt-0.5">Dental Clinic</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0F2442] hover:bg-white/60 active:scale-95 transition"
            >
              <Menu className="w-6 h-6 stroke-[2]" />
            </button>
          </div>

          {/* Hero Photography — Exact Smiling Angle + Gloved Hands */}
          <div className="relative h-[268px] w-full overflow-hidden bg-[#DCEBFB]">
            <Image
              src={heroExactAngle}
              alt="Smiling dental patient receiving gentle checkup at BrightSmile"
              fill
              priority
              sizes="430px"
              referrerPolicy="no-referrer"
              className="object-cover object-[52%_26%]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#EFF6FF]/45 via-transparent to-transparent pointer-events-none" />

            {/* Multi-layer Curved White Wave + Left Blue Corner Accent + Gold Ribbon */}
            <svg
              viewBox="0 0 430 96"
              preserveAspectRatio="none"
              className="absolute -bottom-[1px] inset-x-0 w-full h-[92px] pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="top-wave-gold" x1="0" y1="20" x2="180" y2="75" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F5D376" />
                  <stop offset="70%" stopColor="#DFAF45" />
                  <stop offset="100%" stopColor="#F5D376" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Soft frosted wave mist */}
              <path d="M0 14C96 64 252 80 430 42V96H0V14Z" fill="#FFFFFF" fillOpacity="0.48" />
              {/* Foreground crisp white curve */}
              <path d="M0 28C108 72 268 82 430 48V96H0V28Z" fill="#FFFFFF" />
              {/* Subtle warm gold ribbon hugging left side of curve */}
              <path
                d="M0 22C58 54 128 68 205 68"
                stroke="url(#top-wave-gold)"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          {/* Hero Copy & Primary CTA */}
          <div className="relative bg-white px-5 pt-0 pb-7 text-center">
            {/* Soft ice-blue atmospheric corner highlight */}
            <div
              className="absolute right-0 top-4 w-36 h-36 rounded-full bg-[#E3EFFC]/65 blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Eyebrow */}
            <div className="relative z-10 flex items-center justify-center gap-2.5 px-2">
              <span className="h-[1.5px] w-8 bg-[#DDB456]" />
              <span className="text-[10.5px] font-bold tracking-[0.14em] text-[#143056] whitespace-nowrap">
                HEALTHY SMILE • BRIGHTER LIFE
              </span>
              <span className="h-[1.5px] w-8 bg-[#DDB456]" />
            </div>

            {/* Display Headline */}
            <h1 className="relative z-10 mt-1.5 font-display text-[36px] font-bold leading-[1.06] text-[#0F2442] tracking-[-0.02em] text-balance">
              Your Perfect
              <br />
              Smile
              <AwaitsCalligraphy />
            </h1>

            <p className="relative z-10 mt-2 mx-auto max-w-[305px] text-[13.5px] font-medium text-[#344B67] leading-[1.45]">
              Expert dental care with the latest technology for a healthier, more confident smile.
            </p>

            {/* Primary Pill CTA */}
            <div className="relative z-10 mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => openBooking('Free Consultation')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-gradient-to-b from-[#2E96FF] via-[#0B66E4] to-[#0044AD] text-white text-[14px] font-semibold tracking-tight shadow-[0_12px_26px_-4px_rgba(11,102,228,0.52),inset_0_1.5px_1px_rgba(255,255,255,0.45)] hover:brightness-105 active:scale-[0.98] transition whitespace-nowrap"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* +5K Happy Patients */}
            <div className="relative z-10 mt-3.5 flex items-center justify-center gap-2.5">
              <div className="flex -space-x-2">
                {[
                  { img: avatarSarah, alt: 'Patient Sarah', pos: 'object-top scale-110' },
                  { img: avatarJames, alt: 'Patient James', pos: 'object-top scale-110' },
                  { img: avatarAmina, alt: 'Patient Amina', pos: 'object-[50%_14%] scale-[1.3]' },
                  { img: promoThumbsUpMan, alt: 'Patient Daniel', pos: 'object-top scale-110' },
                ].map((person) => (
                  <div
                    key={person.alt}
                    className="relative w-7 h-7 rounded-full ring-2 ring-white overflow-hidden shadow-sm"
                  >
                    <Image
                      src={person.img}
                      alt={person.alt}
                      fill
                      sizes="28px"
                      referrerPolicy="no-referrer"
                      className={`object-cover ${person.pos}`}
                    />
                  </div>
                ))}
              </div>
              <span className="text-[12.5px] font-bold text-[#0F2442] tabular-nums">
                +5K Happy Patients
              </span>
            </div>
          </div>
        </header>

        {/* ======================== 3-COLUMN TRUST STRIP + LOWER-LEFT SWOOP ======================== */}
        <section
          className="relative px-4 pt-1 pb-6 bg-gradient-to-b from-white via-[#F9FCFF] to-[#F3F8FE]"
          aria-label="Clinic highlights"
        >
          {/* Exact Lower-Left Royal Blue Curved Wave & Gold Diagonal Ribbon tucking behind Trust Strip */}
          <svg
            viewBox="0 0 210 130"
            className="absolute left-0 -top-11 w-[155px] h-[115px] pointer-events-none z-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="corner-blue" x1="0" y1="28" x2="110" y2="125" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1B86FB" />
                <stop offset="100%" stopColor="#0447B3" />
              </linearGradient>
              <linearGradient id="corner-gold" x1="0" y1="8" x2="105" y2="62" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F5D376" />
                <stop offset="100%" stopColor="#D6A136" />
              </linearGradient>
            </defs>
            <path d="M0 34C38 56 76 74 118 82L102 130H0V34Z" fill="url(#corner-blue)" />
            <path d="M0 10C34 32 72 48 112 58" stroke="url(#corner-gold)" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>

          <div className="relative z-10 grid grid-cols-3 divide-x divide-[#C9DDF8] rounded-[18px] bg-gradient-to-b from-[#FFFFFF]/95 via-[#F7FBFF]/95 to-[#EAF3FE]/95 backdrop-blur-xs border border-[#C6DDF9] shadow-[0_12px_28px_-10px_rgba(11,102,228,0.2),inset_0_1px_0_rgba(255,255,255,0.95)] py-3">
            <div className="flex flex-col items-center text-center px-2">
              <div className="h-8 flex items-center justify-center mb-1">
                <ToothTrustSolidIcon />
              </div>
              <span className="text-[11px] font-bold text-[#142D52] leading-tight">
                Advanced
                <br />
                Technology
              </span>
            </div>
            <div className="flex flex-col items-center text-center px-2">
              <div className="h-8 flex items-center justify-center mb-1">
                <ClinicianTrustSolidIcon />
              </div>
              <span className="text-[11px] font-bold text-[#142D52] leading-tight">
                Experienced
                <br />
                Dentists
              </span>
            </div>
            <div className="flex flex-col items-center text-center px-2">
              <div className="h-8 flex items-center justify-center text-[#0A62DC] mb-1">
                <ShieldCheck className="w-[27px] h-[27px] fill-[#0A62DC] text-white stroke-[2]" />
              </div>
              <span className="text-[11px] font-bold text-[#142D52] leading-tight">
                Painless
                <br />
                Treatment
              </span>
            </div>
          </div>
        </section>

        {/* ======================== OUR DENTAL SERVICES (3+2 PHOTOREALISTIC 3D GRID) ======================== */}
        <section
          id="services"
          className="relative px-4 pt-2 pb-8 bg-gradient-to-b from-[#F3F8FE] via-[#F7FAFF] to-[#EDF4FD]"
        >
          <SectionHeading
            title="Our Dental Services"
            subtitle="Comprehensive care for all your dental needs"
          />

          {/* Top Row: 3 Cards */}
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {SERVICES.slice(0, 3).map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveServiceDetail(service)}
                className="group relative flex flex-col items-center justify-between rounded-[18px] bg-white p-2 pb-3 border border-[#EBF2FB] shadow-[0_10px_24px_-8px_rgba(15,36,66,0.14)] hover:-translate-y-0.5 active:scale-[0.98] transition text-center"
              >
                <div className="w-full h-[74px] rounded-[12px] overflow-hidden bg-white flex items-center justify-center mb-1.5 relative">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="130px"
                    referrerPolicy="no-referrer"
                    className={
                      service.isPhoto
                        ? 'object-cover scale-105'
                        : 'object-contain p-0.5 mix-blend-multiply scale-110'
                    }
                  />
                </div>
                <span className="text-[11.5px] font-bold text-[#102849] leading-[1.2] px-0.5 min-h-[28px] flex items-center justify-center">
                  {service.title}
                </span>
                <span className="mt-1.5 w-6 h-6 rounded-full bg-[#F5F7FA] border border-[#E2EAF4] text-[#0F2442] flex items-center justify-center shadow-xs group-hover:bg-[#0B66E4] group-hover:text-white group-hover:border-[#0B66E4] transition">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
                </span>
              </button>
            ))}
          </div>

          {/* Bottom Row: 2 Wider Centered Cards */}
          <div className="mt-2.5 grid grid-cols-2 gap-3 px-2.5">
            {SERVICES.slice(3, 5).map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveServiceDetail(service)}
                className="group relative flex flex-col items-center justify-between rounded-[18px] bg-white p-2.5 pb-3 border border-[#EBF2FB] shadow-[0_10px_24px_-8px_rgba(15,36,66,0.14)] hover:-translate-y-0.5 active:scale-[0.98] transition text-center"
              >
                <div className="w-full h-[80px] rounded-[12px] overflow-hidden bg-white flex items-center justify-center mb-1.5 relative">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="180px"
                    referrerPolicy="no-referrer"
                    className="object-contain p-1 mix-blend-multiply scale-110"
                  />
                </div>
                <span className="text-[12px] font-bold text-[#102849] leading-[1.2]">
                  {service.title}
                </span>
                <span className="mt-1.5 w-6 h-6 rounded-full bg-[#F5F7FA] border border-[#E2EAF4] text-[#0F2442] flex items-center justify-center shadow-xs group-hover:bg-[#0B66E4] group-hover:text-white group-hover:border-[#0B66E4] transition">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
                </span>
              </button>
            ))}
          </div>

          {/* 3D Botanical Leaves on left & right bottom edges */}
          <div className="absolute bottom-1.5 left-1">
            <LeafAccent />
          </div>
          <div className="absolute bottom-1.5 right-1">
            <LeafAccent flip />
          </div>
        </section>

        {/* ======================== WHY CHOOSE BRIGHTSMILE? ======================== */}
        <section
          id="about"
          className="relative px-4 py-6 bg-gradient-to-br from-[#F4F8FF] via-[#FFFFFF] to-[#EBF3FE] border-y border-[#E6EFFA] overflow-hidden"
        >
          <div
            className="absolute -right-8 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-[#E8F1FD]/80 blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between gap-2.5">
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-[20px] font-bold text-[#0F2442] leading-tight">
                Why Choose BrightSmile?
              </h2>
              <ul className="mt-3 space-y-2">
                {[
                  'Highly skilled and caring dental team',
                  'State-of-the-art equipment',
                  'Safe & comfortable environment',
                  'Affordable prices',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-[12px] font-semibold text-[#1E3556] leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 fill-[#0B66E4] text-white shrink-0 mt-0.5 stroke-[2.4]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('gallery')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-5 py-2 rounded-full bg-gradient-to-b from-[#FFE07D] via-[#F5B731] to-[#DD9213] text-[#142642] text-[12.5px] font-bold shadow-[0_10px_20px_-6px_rgba(221,146,19,0.55),inset_0_1.5px_1px_rgba(255,255,255,0.65)] hover:brightness-105 active:scale-[0.98] transition whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>

            <div className="shrink-0">
              <ExperienceLaurelBadge />
            </div>
          </div>
        </section>

        {/* ======================== WHAT OUR PATIENTS SAY ======================== */}
        <section
          id="reviews"
          className="relative px-4 pt-6 pb-5 bg-gradient-to-b from-white via-[#F6FAFF] to-[#EEF5FE] overflow-hidden"
        >
          {/* Soft ambient icy-blue sweeping backdrop behind cards */}
          <svg
            viewBox="0 0 430 280"
            className="absolute inset-x-0 top-14 w-full h-[260px] pointer-events-none opacity-65"
            aria-hidden="true"
          >
            <path d="M0 40C130 0 280 95 430 35V240C290 275 130 190 0 230V40Z" fill="#E6F0FC" />
          </svg>

          <div className="relative z-10">
            <SectionHeading title="What Our Patients Say" subtitle="Real smiles. Real stories." />

            <div className="mt-4 min-h-[304px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialPage}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {TESTIMONIAL_PAGES[testimonialPage].map((item) => (
                    <article
                      key={item.name}
                      className="flex items-center gap-3.5 rounded-[20px] bg-white p-3.5 border border-[#EDF2FA] shadow-[0_12px_28px_-8px_rgba(15,36,66,0.12)]"
                    >
                      <div className="relative w-[62px] h-[62px] rounded-full overflow-hidden ring-2 ring-[#F2F6FC] shadow-sm shrink-0">
                        <Image
                          src={item.photo}
                          alt={item.name}
                          fill
                          sizes="62px"
                          referrerPolicy="no-referrer"
                          className={`object-cover ${item.objectPos}`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-0.5 mb-1" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-3.5 h-3.5 fill-[#F6B933] text-[#F6B933]"
                            />
                          ))}
                        </div>
                        <p className="text-[12.5px] font-medium text-[#1D3352] leading-snug">
                          {item.quote}
                        </p>
                        <p className="mt-1 text-[12px] font-bold text-[#0F2442]">
                          — {item.name}
                        </p>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Testimonial pages">
              {TESTIMONIAL_PAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={testimonialPage === idx}
                  aria-label={`View testimonials group ${idx + 1}`}
                  onClick={() => setTestimonialPage(idx)}
                  className="p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B66E4] rounded-full"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      testimonialPage === idx
                        ? 'w-2.5 h-2.5 bg-[#0B66E4]'
                        : 'w-2 h-2 bg-[#CBD8EA] hover:bg-[#9FB7D8]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== OUR CLINIC GALLERY ======================== */}
        <section id="gallery" className="px-4 pt-3 pb-6 bg-white">
          <SectionHeading title="Our Clinic Gallery" subtitle="A glimpse of our modern clinic" />

          <div className="mt-4 space-y-2.5">
            <div className="grid grid-cols-12 gap-2.5">
              <button
                type="button"
                onClick={() => setLightboxItem(GALLERY_ITEMS[0])}
                className="col-span-7 relative h-[152px] rounded-2xl overflow-hidden shadow-sm border border-[#E9F0FA] group"
              >
                <Image
                  src={GALLERY_ITEMS[0].image}
                  alt={GALLERY_ITEMS[0].title}
                  fill
                  sizes="250px"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${GALLERY_ITEMS[0].className} group-hover:scale-105 transition duration-300`}
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxItem(GALLERY_ITEMS[1])}
                className="col-span-5 relative h-[152px] rounded-2xl overflow-hidden shadow-sm border border-[#E9F0FA] group"
              >
                <Image
                  src={GALLERY_ITEMS[1].image}
                  alt={GALLERY_ITEMS[1].title}
                  fill
                  sizes="170px"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${GALLERY_ITEMS[1].className} group-hover:scale-105 transition duration-300`}
                />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {GALLERY_ITEMS.slice(2).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative h-[94px] rounded-2xl overflow-hidden shadow-sm border border-[#E9F0FA] group"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="130px"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${item.className ?? ''} group-hover:scale-105 transition duration-300`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== SEAMLESS CUTOUT PROMO BANNER ======================== */}
        <section className="px-4 pb-6 bg-white">
          <div className="relative h-[170px] rounded-[24px] overflow-hidden shadow-[0_16px_36px_-10px_rgba(11,102,228,0.46)] bg-gradient-to-r from-[#EBF4FD] via-[#277FE9] to-[#0652C7]">
            {/* Clean Studio Cutout Portrait seamlessly blended via multiply + horizontal fade mask */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[56%] pointer-events-none"
              style={{
                WebkitMaskImage: 'linear-gradient(to right, black 56%, transparent 98%)',
                maskImage: 'linear-gradient(to right, black 56%, transparent 98%)',
              }}
            >
              <Image
                src={promoThumbsUpMan}
                alt="Confident smiling patient giving thumbs up"
                fill
                sizes="230px"
                referrerPolicy="no-referrer"
                className="object-cover object-top mix-blend-multiply scale-[1.08]"
              />
            </div>

            {/* Right Text & CTA */}
            <div className="relative z-10 h-full w-[56%] ml-auto pr-4 pl-2 py-4 flex flex-col justify-center text-white">
              <h2 className="font-display text-[20.5px] font-bold leading-[1.1] tracking-tight drop-shadow-xs">
                Your Smile
                <br />
                Our Priority
              </h2>
              <p className="mt-1.5 text-[11px] font-medium text-white/95 leading-[1.36]">
                Book your appointment today and take the first step towards a healthier smile.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => openBooking('General Dentistry')}
                  className="mt-3 inline-flex items-center justify-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-full bg-white text-[#0F2442] text-[12px] font-bold shadow-[0_6px_16px_rgba(7,26,61,0.22)] hover:bg-[#F3F8FF] active:scale-[0.98] transition whitespace-nowrap"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== FREQUENTLY ASKED QUESTIONS ======================== */}
        <section className="px-4 pt-2 pb-7 bg-gradient-to-b from-white to-[#F2F7FE]">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Find answers to common questions"
          />

          <div className="mt-4 space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-[#E6EFFA] shadow-[0_6px_18px_-8px_rgba(15,36,66,0.09)] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[46px] flex items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-bold text-[#102849] hover:bg-[#F8FBFF] transition"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0B66E4] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-3.5 pt-0.5 text-[12px] font-medium text-[#4A607A] leading-relaxed border-t border-[#F1F5FB]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================== GET IN TOUCH, MAP & FINAL GLOWING CTA ======================== */}
        <section
          id="contact"
          className="relative px-4 pt-6 pb-8 bg-gradient-to-b from-[#EAF2FD] via-[#F4F8FF] to-[#ECF3FD] overflow-hidden"
        >
          <svg
            viewBox="0 0 430 140"
            className="absolute top-0 inset-x-0 w-full h-[130px] pointer-events-none opacity-65"
            aria-hidden="true"
          >
            <path d="M0 30C120 -10 280 80 430 15V0H0V30Z" fill="#DCEBFB" />
          </svg>

          <div className="relative z-10 text-center">
            <h2 className="font-display text-[23px] font-bold text-[#0F2442] leading-tight">
              Get In Touch
            </h2>
            <p className="mt-0.5 text-[12.5px] font-medium text-[#435975]">
              We&apos;re here to help you
            </p>
          </div>

          <div className="relative z-10 mt-4 rounded-[20px] bg-white border border-[#E5EEF9] shadow-[0_12px_30px_-8px_rgba(15,36,66,0.11)] divide-y divide-[#EFF4FB]">
            <a
              href="tel:+15551234567"
              className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-[#F7FAFF] transition first:rounded-t-[20px]"
            >
              <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#2A8FFF] to-[#085AD1] text-white flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(11,102,228,0.28)]">
                <Phone className="w-4 h-4 stroke-[2.3]" />
              </span>
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#0F2442] tabular-nums">
                  +1 (555) 123-4567
                </div>
                <div className="text-[11.5px] font-medium text-[#526884]">Call us anytime</div>
              </div>
            </a>

            <button
              type="button"
              onClick={() => setInfoModal('map')}
              className="w-full flex items-center gap-3.5 px-4 py-3.5 hover:bg-[#F7FAFF] transition text-left"
            >
              <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#2A8FFF] to-[#085AD1] text-white flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(11,102,228,0.28)]">
                <MapPin className="w-4 h-4 stroke-[2.3]" />
              </span>
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#0F2442]">
                  123 Wellness Ave,
                </div>
                <div className="text-[12.5px] font-semibold text-[#2E486B]">
                  New York, NY
                </div>
              </div>
            </button>

            <a
              href="mailto:hello@brightsmile.com"
              className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-[#F7FAFF] transition last:rounded-b-[20px]"
            >
              <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#2A8FFF] to-[#085AD1] text-white flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(11,102,228,0.28)]">
                <Mail className="w-4 h-4 stroke-[2.3]" />
              </span>
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#0F2442]">
                  hello@brightsmile.com
                </div>
                <div className="text-[11.5px] font-medium text-[#526884]">Send us an email</div>
              </div>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setInfoModal('map')}
            aria-label="Open BrightSmile Dental Clinic location details"
            className="relative z-10 mt-4 w-full h-[134px] rounded-[20px] overflow-hidden border border-[#DCE8F8] shadow-[0_12px_28px_-8px_rgba(15,36,66,0.14)] group block text-left"
          >
            <ClinicMapArtwork />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="flex items-center gap-1.5 -mt-2">
                <div className="w-8 h-8 rounded-full bg-[#E11D48] text-white flex items-center justify-center shadow-[0_6px_14px_rgba(225,29,72,0.45)] ring-2 ring-white">
                  <MapPin className="w-4 h-4 fill-white text-[#E11D48]" />
                </div>
                <div className="rounded-xl bg-white px-3 py-1.5 shadow-[0_10px_22px_rgba(15,36,66,0.18)] border border-[#E8EFF8]">
                  <div className="text-[11.5px] font-bold text-[#0F2442] leading-tight">
                    BrightSmile
                  </div>
                  <div className="text-[10px] font-medium text-[#4D6480] leading-tight">
                    Dental Clinic
                  </div>
                </div>
              </div>
            </div>
          </button>

          {/* Final Luminous Conversion Card with Seamless Glowing 3D Tooth */}
          <div className="relative z-10 mt-4 h-[196px] rounded-[24px] overflow-hidden bg-gradient-to-br from-[#04235B] via-[#084FB8] to-[#1173E8] px-5 py-5 shadow-[0_20px_42px_-10px_rgba(11,92,201,0.55)] flex items-center">
            {/* Radial mask around 3D glowing tooth so it blends seamlessly with zero border */}
            <div
              className="absolute right-[-16px] top-1/2 -translate-y-1/2 w-[215px] h-[215px] pointer-events-none"
              style={{
                WebkitMaskImage: 'radial-gradient(circle at 52% 50%, black 46%, transparent 74%)',
                maskImage: 'radial-gradient(circle at 52% 50%, black 46%, transparent 74%)',
              }}
            >
              <Image
                src={finalToothGlow3d}
                alt="Glowing healthy tooth"
                fill
                sizes="215px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 max-w-[58%]">
              <h3 className="font-display text-[21.5px] font-bold text-white leading-[1.12] tracking-tight">
                Healthy Smile.
                <br />
                Happier You.
              </h3>
              <p className="mt-2 text-[11.5px] font-medium text-white/92 leading-snug">
                Book your appointment now and enjoy a brighter smile!
              </p>
              <button
                type="button"
                onClick={() => openBooking('Free Consultation')}
                className="mt-3.5 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-5 py-2 rounded-full bg-gradient-to-b from-[#FFE07D] via-[#F5B731] to-[#DC9113] text-[#122645] text-[12.5px] font-bold shadow-[0_10px_22px_-4px_rgba(244,184,53,0.6),inset_0_1.5px_1px_rgba(255,255,255,0.65)] hover:brightness-105 active:scale-[0.98] transition whitespace-nowrap"
              >
                <span>Book Now</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </section>

        {/* ======================== CURVED DEEP-NAVY FOOTER ======================== */}
        <footer className="relative bg-gradient-to-b from-[#071B3E] to-[#0B2554] text-white pt-12 pb-14">
          {/* Asymmetrical Double-Layered Sweeping Top Wave */}
          <svg
            viewBox="0 0 430 56"
            preserveAspectRatio="none"
            className="absolute -top-[1px] inset-x-0 w-full h-[52px] pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 0H430V10C320 48 165 54 0 22V0Z" fill="#ECF3FD" />
            <path d="M0 16C150 48 310 42 430 6V16C310 52 150 56 0 26V16Z" fill="#7CC0FA" fillOpacity="0.22" />
          </svg>

          <div className="relative z-10 px-5">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-2.5">
                <BrandToothEmblem variant="dark" size={44} />
                <div className="text-left leading-tight">
                  <div className="text-[19px] font-bold tracking-tight text-white">BrightSmile</div>
                  <div className="text-[12.5px] font-medium text-[#A9C4E8]">Dental Clinic</div>
                </div>
              </div>
              <p className="mt-2.5 text-[11.5px] font-medium text-[#B7CCE8]">
                Healthy Smile. Brighter Life.
              </p>

              <div className="mt-4 flex items-center justify-center gap-3">
                {[
                  { label: 'Facebook', icon: Facebook, href: '#contact' },
                  { label: 'Instagram', icon: Instagram, href: '#gallery' },
                  { label: 'YouTube', icon: Youtube, href: '#reviews' },
                  { label: 'LinkedIn', icon: Linkedin, href: '#about' },
                ].map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-8 h-8 rounded-full bg-white text-[#071B3D] flex items-center justify-center hover:bg-[#D8EAFF] active:scale-95 transition"
                  >
                    <Icon className="w-4 h-4 stroke-[2.2]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-12 gap-4 pt-2">
              <div className="col-span-5">
                <h4 className="text-[13px] font-bold text-white mb-2.5">Quick Links</h4>
                <ul className="space-y-1.5 text-[12px] text-[#C5D8F2]">
                  <li>
                    <button type="button" onClick={scrollToTop} className="hover:text-white transition">
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('services')}
                      className="hover:text-white transition"
                    >
                      Services
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('about')}
                      className="hover:text-white transition"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="hover:text-white transition"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-7 border-l border-white/10 pl-4">
                <h4 className="text-[13px] font-bold text-white mb-2.5">Contact Us</h4>
                <ul className="space-y-2 text-[11.5px] text-[#C5D8F2]">
                  <li className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#7BB8FF] shrink-0" />
                    <a href="tel:+15551234567" className="hover:text-white transition tabular-nums">
                      +1 (555) 123-4567
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#7BB8FF] shrink-0" />
                    <a href="mailto:hello@brightsmile.com" className="hover:text-white transition truncate">
                      hello@brightsmile.com
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#7BB8FF] shrink-0 mt-0.5" />
                    <span className="leading-snug">
                      123 Wellness Ave,
                      <br />
                      New York, NY
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-[10px] text-[#9CB7DB]">
              <div>
                © 2026 BrightSmile Dental Clinic.
                <br />
                All rights reserved.
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setInfoModal('privacy')}
                  className="hover:text-white transition"
                >
                  Privacy Policy
                </button>
                <span aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => setInfoModal('terms')}
                  className="hover:text-white transition"
                >
                  Terms of Service
                </button>
              </div>
            </div>
          </div>

          <svg
            viewBox="0 0 430 46"
            preserveAspectRatio="none"
            className="absolute bottom-0 inset-x-0 w-full h-[42px] pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 16C115 38 270 36 430 4V46H0V16Z" fill="#2396F3" />
            <path d="M0 26C140 44 290 40 430 16V46H0V26Z" fill="#7AC8FB" />
          </svg>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="absolute right-4 bottom-3 z-20 w-10 h-10 rounded-full bg-gradient-to-b from-[#339EFF] to-[#0B66E4] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(11,102,228,0.5)] ring-2 ring-white/85 hover:brightness-110 active:scale-95 transition"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </footer>

        {/* ======================== SLIDE-OUT MOBILE MENU DRAWER ======================== */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/50 backdrop-blur-xs flex justify-end"
              onClick={() => setMenuOpen(false)}
            >
              <motion.nav
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                aria-label="Mobile menu"
                className="w-[290px] max-w-[85vw] h-full bg-white p-6 flex flex-col justify-between shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#E9F0FA]">
                    <div className="flex items-center gap-2">
                      <BrandToothEmblem variant="light" size={34} />
                      <span className="font-bold text-[15px] text-[#0F2442]">BrightSmile</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMenuOpen(false)}
                      aria-label="Close menu"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0F2442] hover:bg-[#F3F8FF]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mt-5 space-y-1">
                    {[
                      { label: 'Our Services', id: 'services' },
                      { label: 'Why BrightSmile?', id: 'about' },
                      { label: 'Patient Reviews', id: 'reviews' },
                      { label: 'Clinic Gallery', id: 'gallery' },
                      { label: 'Contact & Map', id: 'contact' },
                    ].map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => scrollToSection(link.id)}
                        className="w-full min-h-[44px] px-3 rounded-xl text-left text-[15px] font-semibold text-[#122A4C] hover:bg-[#EFF6FF] hover:text-[#0B66E4] transition flex items-center justify-between"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-4 h-4 opacity-40" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9F0FA]">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      openBooking('Free Consultation');
                    }}
                    className="w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#1A84FF] to-[#0052CC] text-white text-[14px] font-semibold shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== SERVICE DETAIL SHEET ======================== */}
        <AnimatePresence>
          {activeServiceDetail && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
              onClick={() => setActiveServiceDetail(null)}
            >
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[410px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B66E4]">
                      Treatment Details
                    </div>
                    <h3 className="mt-1 font-display text-[22px] font-bold text-[#0F2442]">
                      {activeServiceDetail.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveServiceDetail(null)}
                    aria-label="Close service details"
                    className="min-h-[40px] min-w-[40px] rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-3 text-[13.5px] text-[#3B526E] leading-relaxed">
                  {activeServiceDetail.shortDesc}
                </p>

                <div className="mt-4 flex items-center gap-3 text-[12px] font-semibold text-[#173256] border-y border-[#EDF2FA] py-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0B66E4]" />
                    {activeServiceDetail.duration}
                  </span>
                  <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0B66E4]" />
                    {activeServiceDetail.highlight}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openBooking(activeServiceDetail.title)}
                  className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#1A84FF] to-[#0052CC] text-white text-[14px] font-semibold shadow-[0_10px_22px_-6px_rgba(11,102,228,0.5)] flex items-center justify-center gap-2"
                >
                  <span>Book {activeServiceDetail.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== GALLERY LIGHTBOX ======================== */}
        <AnimatePresence>
          {lightboxItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setLightboxItem(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[390px] rounded-3xl overflow-hidden bg-white shadow-2xl"
              >
                <div className="relative h-[280px] w-full bg-[#EEF5FE]">
                  <Image
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    fill
                    sizes="390px"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${lightboxItem.className ?? ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close gallery preview"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#0F2442] flex items-center justify-center shadow"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <div className="text-[14px] font-bold text-[#0F2442]">{lightboxItem.title}</div>
                    <div className="text-[11.5px] text-[#566C87]">BrightSmile Dental Clinic · NYC</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxItem(null);
                      openBooking('Free Consultation');
                    }}
                    className="px-4 py-2 rounded-full bg-[#0B66E4] text-white text-[12px] font-semibold whitespace-nowrap"
                  >
                    Book Visit
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== MAP / LEGAL INFO MODAL ======================== */}
        <AnimatePresence>
          {infoModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
              onClick={() => setInfoModal(null)}
            >
              <motion.div
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 36, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[410px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#EDF2FA]">
                  <h3 className="font-display text-[20px] font-bold text-[#0F2442]">
                    {infoModal === 'map' && 'Visit BrightSmile Clinic'}
                    {infoModal === 'privacy' && 'Privacy Policy'}
                    {infoModal === 'terms' && 'Terms of Service'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setInfoModal(null)}
                    aria-label="Close dialog"
                    className="w-9 h-9 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {infoModal === 'map' && (
                  <div className="mt-4 space-y-3 text-[13px] text-[#354C69]">
                    <div className="h-[130px] rounded-2xl overflow-hidden border border-[#DCE8F8] relative">
                      <ClinicMapArtwork />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="rounded-xl bg-white px-3 py-1.5 shadow-md text-[11.5px] font-bold text-[#0F2442] flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#E11D48]" />
                          123 Wellness Ave, New York, NY
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-bold text-[#0F2442]">Clinic Hours</div>
                      <p>Mon – Fri: 8:30 AM – 6:30 PM</p>
                      <p>Saturday: 9:00 AM – 3:00 PM</p>
                    </div>
                    <a
                      href="https://maps.google.com/?q=123+Wellness+Ave+New+York+NY"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] rounded-full bg-[#0B66E4] text-white text-[13px] font-semibold flex items-center justify-center gap-2"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}

                {infoModal === 'privacy' && (
                  <p className="mt-4 text-[13px] text-[#3B526E] leading-relaxed">
                    BrightSmile Dental Clinic protects your personal and clinical information under HIPAA standards. Contact details entered in appointment requests are used strictly to schedule and confirm your dental care visit.
                  </p>
                )}

                {infoModal === 'terms' && (
                  <p className="mt-4 text-[13px] text-[#3B526E] leading-relaxed">
                    Appointments can be rescheduled up to 24 hours in advance at no charge. All treatment quotes are provided in writing following your in-clinic examination.
                  </p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== APPOINTMENT BOOKING MODAL ======================== */}
        <AnimatePresence>
          {bookingOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
              onClick={() => setBookingOpen(false)}
            >
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[420px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EDF2FA]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B66E4]">
                      BrightSmile Scheduling
                    </div>
                    <h3 className="font-display text-[22px] font-bold text-[#0F2442]">
                      {bookingConfirmed ? 'Appointment Requested' : 'Book Your Appointment'}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingOpen(false)}
                    aria-label="Close booking form"
                    className="w-9 h-9 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {bookingConfirmed ? (
                  <div className="py-6 text-center">
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#E8F4FF] text-[#0B66E4] flex items-center justify-center">
                      <Check className="w-7 h-7 stroke-[2.6]" />
                    </div>
                    <h4 className="mt-4 font-display text-[20px] font-bold text-[#0F2442]">
                      We look forward to seeing you, {fullName}!
                    </h4>
                    <p className="mt-2 text-[13px] text-[#455C78] leading-relaxed">
                      Your request for <span className="font-bold text-[#0F2442]">{selectedService}</span> on{' '}
                      <span className="font-bold text-[#0F2442] tabular-nums">{preferredDate}</span> at{' '}
                      <span className="font-bold text-[#0F2442] tabular-nums">{preferredTime}</span> is received. Our coordinator will confirm shortly via{' '}
                      <span className="font-semibold">{contactPhone}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBookingOpen(false)}
                      className="mt-6 w-full min-h-[46px] rounded-full bg-[#0B66E4] text-white text-[14px] font-semibold"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookSubmit} className="mt-4 space-y-3.5">
                    <div>
                      <label htmlFor="service-select" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                        Select Treatment
                      </label>
                      <select
                        id="service-select"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3 text-[13px] font-medium text-[#0F2442] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                      >
                        <option value="Free Consultation">Free Smile Consultation</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label htmlFor="appt-date" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                          Preferred Date
                        </label>
                        <input
                          id="appt-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full h-11 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3 text-[12.5px] font-medium text-[#0F2442] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                        />
                      </div>
                      <div>
                        <label htmlFor="appt-time" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                          Time Slot
                        </label>
                        <select
                          id="appt-time"
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full h-11 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3 text-[12.5px] font-medium text-[#0F2442] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                        >
                          <option value="09:30 AM">09:30 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="02:30 PM">02:30 PM</option>
                          <option value="04:15 PM">04:15 PM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="patient-name" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                        Full Name
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        placeholder="e.g. Sarah Miller"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3.5 text-[13px] text-[#0F2442] placeholder:text-[#8CA0B8] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                      />
                    </div>

                    <div>
                      <label htmlFor="patient-contact" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                        Phone or Email
                      </label>
                      <input
                        id="patient-contact"
                        type="text"
                        placeholder="+1 (555) 000-0000 or email"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3.5 text-[13px] text-[#0F2442] placeholder:text-[#8CA0B8] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                      />
                    </div>

                    {formError && (
                      <p className="text-[12px] font-semibold text-[#C81E1E]" role="alert">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-2 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#1A84FF] via-[#0B66E4] to-[#0049B8] text-white text-[14px] font-semibold shadow-[0_10px_24px_-4px_rgba(11,102,228,0.48)] hover:brightness-105 active:scale-[0.98] transition flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Confirm Appointment Request</span>
                    </button>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
