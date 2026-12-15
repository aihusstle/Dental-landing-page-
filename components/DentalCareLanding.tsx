'use client';

import React, { useState, useRef } from 'react';
import Image, { StaticImageData } from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Clock,
  Heart,
  Sparkles,
  Play,
  Award,
  Gem,
  Cpu,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Star,
  Check,
  Plus,
  Minus,
  Phone,
  MapPin,
  Mail,
  MessageCircle,
  User,
  Facebook,
  Instagram,
  Youtube,
  Globe,
  ExternalLink,
  CheckCircle2,
  Stethoscope,
} from 'lucide-react';

import heroExactAngle from '@/src/assets/images/hero_exact_angle_1797169433531.jpg';
import heroCloseupPatient from '@/src/assets/images/hero_closeup_patient_1797168926006.jpg';
import serviceBraces from '@/src/assets/images/service_braces_1797168537019.jpg';
import serviceImplant3d from '@/src/assets/images/service_implant_3d_1797169434653.jpg';
import serviceGeneral3d from '@/src/assets/images/service_general_3d_1797169436037.jpg';
import serviceWhitening3d from '@/src/assets/images/service_whitening_3d_1797169434686.jpg';
import finalToothGlow3d from '@/src/assets/images/final_tooth_glow_3d_1797169436079.jpg';
import clinicDentalChair from '@/src/assets/images/clinic_dental_chair_1797168535091.jpg';
import clinicReception from '@/src/assets/images/clinic_reception_1797168535393.jpg';
import galleryDentistCare from '@/src/assets/images/gallery_dentist_care_1797168536102.jpg';
import gallerySterileTools from '@/src/assets/images/gallery_sterile_tools_1797168926642.jpg';
import avatarSarah from '@/src/assets/images/avatar_sarah_1797168928009.jpg';
import avatarJames from '@/src/assets/images/avatar_james_1797168927156.jpg';
import avatarAmina from '@/src/assets/images/avatar_amina_1797168928989.jpg';

import {
  DentalCareLogoMark,
  OurPriorityScript,
  ClinicMapArtwork,
  LeafAccent,
} from './ClinicArtwork';

interface ServiceItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  fullTitle: string;
  shortDesc: string;
  duration: string;
  highlight: string;
  priceHint: string;
  image: StaticImageData;
  imgClass: string;
}

interface DentistProfile {
  id: string;
  name: string;
  credential: string;
  bio: string;
  experience: string;
  specialties: string[];
  photo: StaticImageData;
}

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  unit: string;
  popular?: boolean;
  features: string[];
  image: StaticImageData;
  imgClass: string;
}

interface GalleryCase {
  id: string;
  title: string;
  treatment: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: StaticImageData;
  afterImage: StaticImageData;
  beforeFilter: string;
  afterFilter: string;
  summary: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'orthodontics',
    titleLine1: 'Orthodontics',
    titleLine2: 'Braces',
    fullTitle: 'Orthodontics & Braces',
    shortDesc:
      'Low-profile ceramic brackets and clear aligner systems engineered for comfortable, predictable bite alignment.',
    duration: '45 min consult',
    highlight: '3D digital smile simulation included',
    priceHint: 'From $499/mo',
    image: serviceBraces,
    imgClass: 'object-cover object-center scale-105',
  },
  {
    id: 'whitening',
    titleLine1: 'Teeth',
    titleLine2: 'Whitening',
    fullTitle: 'Teeth Whitening',
    shortDesc:
      'Enamel-safe clinical LED whitening that lifts deep intrinsic stains up to 6 shades brighter in a single visit.',
    duration: '45 min session',
    highlight: 'Zero-sensitivity protective barrier',
    priceHint: 'Single-visit treatment',
    image: heroCloseupPatient,
    imgClass: 'object-cover object-[42%_48%] scale-125',
  },
  {
    id: 'implants',
    titleLine1: 'Dental',
    titleLine2: 'Implants',
    fullTitle: 'Dental Implants',
    shortDesc:
      'Permanent biocompatible titanium implants topped with custom-shaded porcelain crowns for lifelong stability.',
    duration: '60–90 min',
    highlight: 'CBCT 3D-guided precision placement',
    priceHint: 'From $2,499/implant',
    image: serviceImplant3d,
    imgClass: 'object-contain bg-[#F2F7FD] p-1',
  },
  {
    id: 'veneers',
    titleLine1: 'Veneers',
    titleLine2: '& Aesthetics',
    fullTitle: 'Veneers & Aesthetics',
    shortDesc:
      'Ultra-thin hand-layered porcelain veneers crafted to refine tooth symmetry, shade, and natural translucency.',
    duration: '2 visits',
    highlight: 'Minimally invasive enamel prep',
    priceHint: 'From $1,299/tooth',
    image: serviceGeneral3d,
    imgClass: 'object-contain bg-[#F4F8FE] p-1',
  },
];

const DENTISTS: DentistProfile[] = [
  {
    id: 'vance',
    name: 'Dr. Robert Vance, DDS',
    credential: 'DDS, Board Certified',
    bio: 'With over 14 years in restorative and cosmetic dentistry, Dr. Vance combines gentle chairside care with 3D digital treatment planning.',
    experience: '14+ Years Experience',
    specialties: ['Cosmetic Veneers', 'Smile Makeovers', 'Preventive Care'],
    photo: avatarJames,
  },
  {
    id: 'rostova',
    name: 'Dr. Elena Rostova, MDS',
    credential: 'MDS, Implant Specialist',
    bio: 'Fellowship-trained in guided implantology and full-arch reconstruction, Dr. Rostova focuses on minimally invasive, pain-free procedures.',
    experience: '12+ Years Experience',
    specialties: ['Dental Implants', 'Guided Surgery', 'Orthodontic Alignment'],
    photo: avatarSarah,
  },
];

const APPOINTMENT_DAYS = [
  { day: 'Mon', date: '15', iso: '2026-12-15' },
  { day: 'Tue', date: '16', iso: '2026-12-16' },
  { day: 'Wed', date: '17', iso: '2026-12-17' },
  { day: 'Thu', date: '18', iso: '2026-12-18' },
  { day: 'Fri', date: '19', iso: '2026-12-19' },
];

const APPOINTMENT_TIMES = ['09:00', '11:00', '13:00', '15:00'];

const TESTIMONIALS = [
  {
    name: 'Sarah K.',
    treatment: 'Teeth Whitening',
    photo: avatarSarah,
    quote: '“Excellent service and amazing results. Highly recommended!”',
  },
  {
    name: 'James M.',
    treatment: 'Dental Implants',
    photo: avatarJames,
    quote: '“The 3D scan was effortless and my new implant feels completely natural.”',
  },
  {
    name: 'Amina R.',
    treatment: 'Orthodontics',
    photo: avatarAmina,
    quote: '“Clean modern suites, clear pricing, and the kindest dental team in NYC.”',
  },
];

const GALLERY_CASES: GalleryCase[] = [
  {
    id: 'whitening-case',
    title: 'In-Office Enamel Brightening',
    treatment: 'Clinical LED Whitening · 45 min',
    beforeLabel: 'Before',
    afterLabel: 'After',
    beforeImage: serviceBraces,
    afterImage: serviceBraces,
    beforeFilter: 'sepia-[0.45] saturate-[1.35] brightness-[0.86] contrast-[1.06]',
    afterFilter: 'brightness-[1.12] saturate-[0.78] contrast-[1.08]',
    summary: '5-shade lift in a single desensitized session without post-visit sensitivity.',
  },
  {
    id: 'restoration-case',
    title: 'Porcelain Veneer & Gap Restoration',
    treatment: 'Custom Aesthetics · 2 Visits',
    beforeLabel: 'Before',
    afterLabel: 'After',
    beforeImage: heroCloseupPatient,
    afterImage: heroCloseupPatient,
    beforeFilter: 'sepia-[0.38] saturate-[1.2] brightness-[0.84]',
    afterFilter: 'brightness-[1.08] contrast-[1.06]',
    summary: 'Balanced incisal symmetry and seamless shade matching with natural translucency.',
  },
];

const TOUR_SLIDES = [
  {
    title: 'Digital Treatment Suite',
    caption: 'Ergonomic memory-foam chairs with overhead panoramic diagnostics.',
    image: clinicDentalChair,
  },
  {
    title: 'Welcoming Reception Lounge',
    caption: 'Calm architectural lobby designed for zero-stress check-ins.',
    image: clinicReception,
  },
  {
    title: 'Specialist Consultation',
    caption: 'One-on-one 3D scan review so every option is crystal clear.',
    image: galleryDentistCare,
  },
  {
    title: 'Hospital-Grade Sterilization',
    caption: 'Autoclave-certified instruments sealed fresh for every patient.',
    image: gallerySterileTools,
  },
];

const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    price: '$499',
    unit: '/month',
    features: ['Braces Treatment', 'Regular Checkups', 'Care Plan'],
    image: serviceBraces,
    imgClass: 'object-cover',
  },
  {
    id: 'implants',
    name: 'Implants',
    price: '$2,499',
    unit: '/implant',
    popular: true,
    features: ['Implant Surgery', 'Premium Crown', 'Follow-up Care'],
    image: serviceImplant3d,
    imgClass: 'object-contain p-1',
  },
  {
    id: 'veneers',
    name: 'Veneers',
    price: '$1,299',
    unit: '/tooth',
    features: ['Cosmetic Veneers', 'Smile Makeover', 'Long Lasting Results'],
    image: serviceWhitening3d,
    imgClass: 'object-contain p-1',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Is the treatment painful?',
    a: 'We prioritize gentle, stress-free care using topical numbing gels, computerized micro-anesthesia, and minimally invasive ultrasonic instruments.',
  },
  {
    q: 'How long does the treatment take?',
    a: 'Routine cleanings and LED whitening take 45 minutes. Orthodontics and custom veneers are mapped on a clear visit-by-visit timeline during your consult.',
  },
  {
    q: 'How much does it cost?',
    a: 'Transparent treatment pricing starts at $499/mo for orthodontics, $1,299/tooth for veneers, and $2,499/implant with 0% monthly financing available.',
  },
  {
    q: 'Are the results permanent?',
    a: 'Titanium dental implants are designed to last a lifetime with routine hygiene. Porcelain veneers typically last 12–15+ years with regular checkups.',
  },
  {
    q: 'Do you accept insurance?',
    a: 'Yes, we accept most major PPO dental insurance plans and submit all claims directly on your behalf so you never deal with paperwork.',
  },
];

export default function DentalCareLanding() {
  const topRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Inline scheduler state
  const [selectedDayIdx, setSelectedDayIdx] = useState(1); // Tue 16 default
  const [selectedTime, setSelectedTime] = useState('11:00');

  // Testimonial carousel state
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // FAQ state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // Modals
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeDentist, setActiveDentist] = useState<DentistProfile | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourIdx, setTourIdx] = useState(0);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [compareSlider, setCompareSlider] = useState(50);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('Orthodontics & Braces');
  const [bookingDoctor, setBookingDoctor] = useState('Any Available Specialist');
  const [bookingName, setBookingName] = useState('');
  const [bookingContact, setBookingContact] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Callback form in Contact section
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackError, setCallbackError] = useState('');
  const [callbackSent, setCallbackSent] = useState(false);

  // Utility modals
  const [infoModal, setInfoModal] = useState<'map' | 'whatsapp' | 'privacy' | 'terms' | null>(null);

  const activeDay = APPOINTMENT_DAYS[selectedDayIdx];

  const scrollToTop = () => {
    setMenuOpen(false);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    setSearchOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openBooking = (serviceName?: string, doctorName?: string) => {
    if (serviceName) setBookingService(serviceName);
    if (doctorName) setBookingDoctor(doctorName);
    setActiveService(null);
    setActiveDentist(null);
    setBookingConfirmed(false);
    setBookingError('');
    setBookingOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || bookingContact.trim().length < 6) {
      setBookingError('Please enter your full name and a valid phone or email.');
      return;
    }
    setBookingError('');
    setBookingConfirmed(true);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackName.trim() || callbackPhone.trim().length < 6) {
      setCallbackError('Please enter your name and phone number.');
      return;
    }
    setCallbackError('');
    setCallbackSent(true);
  };

  const filteredSearchItems = [
    ...SERVICES.map((s) => ({
      type: 'Service',
      label: s.fullTitle,
      detail: `${s.duration} · ${s.priceHint}`,
      action: () => {
        setSearchOpen(false);
        setActiveService(s);
      },
    })),
    ...DENTISTS.map((d) => ({
      type: 'Dentist',
      label: d.name,
      detail: d.credential,
      action: () => {
        setSearchOpen(false);
        setActiveDentist(d);
      },
    })),
    ...FAQ_ITEMS.map((f, idx) => ({
      type: 'FAQ',
      label: f.q,
      detail: f.a,
      action: () => {
        setOpenFaqIdx(idx);
        scrollToSection('faq');
      },
    })),
  ].filter(
    (item) =>
      !searchQuery.trim() ||
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.detail.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#DFECFA] via-[#F2F7FE] to-[#D4E6FA] sm:py-6 flex justify-center items-start">
      <div
        ref={topRef}
        className="relative w-full max-w-[430px] bg-white sm:rounded-[38px] sm:shadow-[0_32px_90px_-18px_rgba(7,26,61,0.26)] sm:border-[1.5px] sm:border-white overflow-hidden"
      >
        {/* ======================== TOP NAVBAR & HERO ======================== */}
        <header className="relative bg-white overflow-hidden">
          {/* Top Navigation Bar */}
          <div className="relative z-30 flex items-center justify-between px-4 pt-3.5 pb-2 bg-white/95 backdrop-blur-xs">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2 text-left rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B66E4]"
            >
              <DentalCareLogoMark size={38} />
              <div className="leading-tight">
                <div className="text-[16px] font-bold tracking-tight text-[#0F2442]">
                  Dental<span className="text-[#0B66E4]">Care</span>
                </div>
                <div className="text-[10.5px] font-medium text-[#4A6382] -mt-0.5">
                  Healthy Smile, Better Life
                </div>
              </div>
            </button>

            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search services and FAQs"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0F2442] hover:bg-[#F0F6FE] active:scale-95 transition"
              >
                <Search className="w-5 h-5 stroke-[2]" />
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0F2442] hover:bg-[#F0F6FE] active:scale-95 transition"
              >
                <Menu className="w-6 h-6 stroke-[2]" />
              </button>
            </div>
          </div>

          {/* Hero Split Canvas with Right Patient Photo & Left Typographic Copy */}
          <div className="relative min-h-[300px] bg-gradient-to-br from-[#FFFFFF] via-[#F7FBFF] to-[#E5F0FC] overflow-hidden">
            {/* Right-aligned Dental Exam Portrait with Smooth Radial Left Fade */}
            <div
              className="absolute right-[-18px] top-0 bottom-0 w-[64%] pointer-events-none"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 20%, black 42%)',
                maskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 20%, black 42%)',
              }}
            >
              <Image
                src={heroExactAngle}
                alt="Smiling patient receiving gentle dental care"
                fill
                priority
                sizes="290px"
                referrerPolicy="no-referrer"
                className="object-cover object-[58%_22%]"
              />
            </div>

            {/* Left Copy Stack */}
            <div className="relative z-10 w-[62%] pl-4 pr-2 pt-5 pb-16">
              <h1 className="font-display text-[32px] font-bold leading-[1.06] text-[#0F2442] tracking-[-0.02em] text-balance">
                Your Perfect
                <br />
                Smile
                <OurPriorityScript />
              </h1>

              <p className="mt-2 text-[12.5px] font-medium text-[#304A6A] leading-[1.4] max-w-[195px]">
                Advanced dental care for a healthier, brighter smile.
              </p>

              <button
                type="button"
                onClick={() => openBooking('General Consultation')}
                className="mt-4 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-gradient-to-b from-[#2A94FF] via-[#0B66E4] to-[#0045AE] text-white text-[12.5px] font-semibold shadow-[0_10px_22px_-4px_rgba(11,102,228,0.52),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:brightness-105 active:scale-[0.98] transition whitespace-nowrap"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
              </button>
            </div>

            {/* Flowing Icy-Blue Bottom Curve Wave */}
            <svg
              viewBox="0 0 430 68"
              preserveAspectRatio="none"
              className="absolute bottom-[-1px] inset-x-0 w-full h-[58px] pointer-events-none z-10"
              aria-hidden="true"
            >
              <path
                d="M0 16C118 52 276 58 430 14V68H0V16Z"
                fill="#FFFFFF"
                fillOpacity="0.6"
              />
              <path
                d="M0 28C124 62 288 64 430 24V68H0V28Z"
                fill="#F3F8FE"
              />
            </svg>
          </div>

          {/* 4-Column Trust Strip */}
          <div className="relative z-20 -mt-7 px-3.5 pb-6 bg-gradient-to-b from-[#F3F8FE] to-white">
            <div className="grid grid-cols-4 divide-x divide-[#D9E8FA] rounded-[18px] bg-white/95 backdrop-blur-xs border border-[#D4E5FA] shadow-[0_12px_28px_-10px_rgba(11,102,228,0.18)] py-2.5">
              {[
                { label: 'Expert\nDentists', icon: Sparkles, target: 'dentists' },
                { label: 'Sterile &\nSafe', icon: ShieldCheck, target: 'why-us' },
                { label: 'Flexible\nHours', icon: Clock, target: 'booking' },
                { label: 'Modern\nClinic', icon: Heart, target: 'tour' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.target)}
                    className="flex flex-col items-center justify-center text-center px-1 py-1 hover:bg-[#F5F9FF] transition rounded-lg"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#EBF4FF] text-[#0B66E4] flex items-center justify-center mb-1">
                      <Icon className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <span className="text-[10.5px] font-bold text-[#142D52] leading-[1.15] whitespace-pre-line">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* ======================== OUR SERVICES (2x2 PHOTO GRID) ======================== */}
        <section
          id="services"
          className="relative px-4 pt-2 pb-8 bg-gradient-to-b from-white via-[#EFF6FE] to-[#E6F0FD] overflow-hidden"
        >
          {/* Sweeping Soft Blue Backdrop Wave */}
          <svg
            viewBox="0 0 430 220"
            className="absolute inset-x-0 top-12 w-full h-[210px] pointer-events-none opacity-80"
            aria-hidden="true"
          >
            <path d="M0 32C130 0 280 78 430 24V190C290 225 130 155 0 198V32Z" fill="#DCEBFB" />
          </svg>

          <div className="relative z-10 text-center">
            <h2 className="font-display text-[23px] font-bold text-[#0F2442] tracking-[-0.015em]">
              Our Services
            </h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#4D637E]">
              Complete dental care under one roof
            </p>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveService(service)}
                className="group rounded-[20px] bg-white p-1.5 pb-3 border border-[#E5EFFB] shadow-[0_12px_26px_-10px_rgba(15,36,66,0.14)] hover:-translate-y-0.5 active:scale-[0.98] transition text-center flex flex-col"
              >
                <div className="relative w-full h-[94px] rounded-[15px] overflow-hidden bg-[#F1F6FC]">
                  <Image
                    src={service.image}
                    alt={service.fullTitle}
                    fill
                    sizes="190px"
                    referrerPolicy="no-referrer"
                    className={`${service.imgClass} group-hover:scale-105 transition duration-300`}
                  />
                </div>
                <div className="mt-2.5 px-1 flex items-center justify-center gap-1 text-[12.5px] font-bold text-[#0F2442] leading-[1.2]">
                  <span>
                    {service.titleLine1}
                    <br />
                    {service.titleLine2}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#0B66E4] shrink-0 group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            ))}
          </div>

          {/* Subtle Leaf Accents */}
          <div className="absolute bottom-2 left-0.5 z-10">
            <LeafAccent />
          </div>
          <div className="absolute bottom-2 right-0.5 z-10">
            <LeafAccent flip />
          </div>
        </section>

        {/* ======================== TAKE A TOUR OF OUR CLINIC ======================== */}
        <section id="tour" className="px-4 pt-3 pb-4 bg-[#E6F0FD]">
          <button
            type="button"
            onClick={() => {
              setTourIdx(0);
              setTourOpen(true);
            }}
            className="relative w-full h-[126px] rounded-[22px] overflow-hidden shadow-[0_14px_30px_-8px_rgba(10,45,105,0.28)] border border-white/70 group block text-left"
          >
            <Image
              src={clinicDentalChair}
              alt="Modern dental clinic interior suite"
              fill
              sizes="400px"
              referrerPolicy="no-referrer"
              className="object-cover object-center group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071B3E]/15 via-[#071B3E]/45 to-[#06245C]/85" />
            <div className="relative z-10 h-full flex items-center justify-end px-5 gap-3">
              <span className="w-11 h-11 rounded-full bg-white text-[#0B66E4] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.25)] group-hover:scale-105 transition shrink-0">
                <Play className="w-5 h-5 fill-[#0B66E4] ml-0.5" />
              </span>
              <div className="text-white">
                <div className="font-display text-[17.5px] font-bold leading-tight">
                  Take a Tour
                  <br />
                  of Our Clinic
                </div>
              </div>
            </div>
          </button>
        </section>

        {/* ======================== ABOUT OUR CLINIC (DEEP BLUE WAVE BANNER) ======================== */}
        <section id="about" className="relative bg-gradient-to-br from-[#052157] via-[#0B4EB8] to-[#1379EB] text-white overflow-hidden">
          {/* Top Curve Cutout */}
          <svg
            viewBox="0 0 430 34"
            preserveAspectRatio="none"
            className="w-full h-[26px] block pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 0H430V6C310 34 150 32 0 12V0Z" fill="#E6F0FD" />
          </svg>

          <div className="relative px-5 pt-2 pb-10 flex items-center">
            {/* Glowing 3D Tooth on Right */}
            <div
              className="absolute right-[-18px] top-1/2 -translate-y-1/2 w-[195px] h-[195px] pointer-events-none"
              style={{
                WebkitMaskImage: 'radial-gradient(circle at 52% 50%, black 44%, transparent 72%)',
                maskImage: 'radial-gradient(circle at 52% 50%, black 44%, transparent 72%)',
              }}
            >
              <Image
                src={finalToothGlow3d}
                alt="Glowing healthy tooth illustration"
                fill
                sizes="195px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 max-w-[60%]">
              <h2 className="font-display text-[21px] font-bold leading-tight">
                About Our Clinic
              </h2>
              <p className="mt-2 text-[11.5px] font-medium text-white/90 leading-relaxed">
                We are committed to providing the highest quality dental care with the latest technology and a gentle touch.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('why-us')}
                className="mt-3.5 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-white text-[#0F2442] text-[12px] font-bold shadow-[0_8px_18px_rgba(4,20,54,0.28)] hover:bg-[#F3F8FF] active:scale-[0.98] transition whitespace-nowrap"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
              </button>
            </div>
          </div>

          {/* Bottom White Curve */}
          <svg
            viewBox="0 0 430 34"
            preserveAspectRatio="none"
            className="absolute bottom-[-1px] inset-x-0 w-full h-[26px] pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 18C130 0 285 32 430 8V34H0V18Z" fill="#F4F8FE" />
          </svg>
        </section>

        {/* ======================== MEET OUR DENTISTS ======================== */}
        <section id="dentists" className="relative px-4 pt-5 pb-7 bg-gradient-to-b from-[#F4F8FE] to-white overflow-hidden">
          <div className="text-center">
            <h2 className="font-display text-[22px] font-bold text-[#0F2442]">
              Meet Our Dentists
            </h2>
          </div>

          <div className="relative z-10 mt-4 space-y-3">
            {DENTISTS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveDentist(doc)}
                className="w-full flex items-center gap-3.5 rounded-[20px] bg-white p-3 border border-[#E6EFFA] shadow-[0_10px_24px_-10px_rgba(15,36,66,0.12)] hover:border-[#BFD9FA] active:scale-[0.99] transition text-left"
              >
                <div className="relative w-[58px] h-[58px] rounded-full overflow-hidden ring-2 ring-[#DCEBFC] shrink-0">
                  <Image
                    src={doc.photo}
                    alt={doc.name}
                    fill
                    sizes="58px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold text-[#0F2442] truncate">
                    {doc.name}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[11.5px] font-medium text-[#4A6382]">
                    <Award className="w-3.5 h-3.5 text-[#0B66E4] shrink-0" />
                    <span>{doc.credential}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8CA6C7] shrink-0" />
              </button>
            ))}
          </div>

          <div className="absolute top-12 left-0">
            <LeafAccent className="w-8 h-8 opacity-85" />
          </div>
          <div className="absolute bottom-2 right-0">
            <LeafAccent flip className="w-8 h-8 opacity-85" />
          </div>
        </section>

        {/* ======================== WHY CHOOSE US? (2x2 FEATURE CARDS) ======================== */}
        <section
          id="why-us"
          className="relative px-4 pt-5 pb-7 bg-gradient-to-b from-white via-[#F6FAFF] to-[#EAF3FE] overflow-hidden"
        >
          <div className="absolute top-6 left-0">
            <LeafAccent className="w-8 h-8" />
          </div>
          <div className="absolute top-6 right-0">
            <LeafAccent flip className="w-8 h-8" />
          </div>

          <div className="relative z-10 text-center">
            <h2 className="font-display text-[22.5px] font-bold text-[#0F2442]">
              Why Choose Us?
            </h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#4D637E]">
              Because your smile deserves the best
            </p>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
            {[
              { title: 'Experienced\nDentists', icon: Gem },
              { title: 'Advanced\nTechnology', icon: Cpu },
              { title: 'Safe &\nComfortable', icon: ShieldCheck },
              { title: 'Personalized\nCare', icon: Heart },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[20px] bg-white/95 border border-[#E5EFFB] px-3 py-4 text-center shadow-[0_10px_24px_-10px_rgba(11,102,228,0.14)] flex flex-col items-center justify-center"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#EBF4FF] text-[#0B66E4] flex items-center justify-center mb-2">
                    <Icon className="w-6 h-6 stroke-[1.9]" />
                  </div>
                  <div className="text-[12.5px] font-bold text-[#0F2442] leading-snug whitespace-pre-line">
                    {item.title}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================== HEALTHY SMILE BRIGHTER FUTURE BANNER ======================== */}
        <section className="relative bg-gradient-to-br from-[#052157] via-[#0B51BC] to-[#147BED] text-white overflow-hidden">
          <svg
            viewBox="0 0 430 30"
            preserveAspectRatio="none"
            className="w-full h-[22px] block pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 0H430V6C290 30 140 28 0 10V0Z" fill="#EAF3FE" />
          </svg>

          <div className="relative px-5 pt-2 pb-10 flex items-center">
            <div
              className="absolute right-[-16px] top-1/2 -translate-y-1/2 w-[190px] h-[190px] pointer-events-none"
              style={{
                WebkitMaskImage: 'radial-gradient(circle at 52% 50%, black 44%, transparent 72%)',
                maskImage: 'radial-gradient(circle at 52% 50%, black 44%, transparent 72%)',
              }}
            >
              <Image
                src={finalToothGlow3d}
                alt="Healthy glowing tooth"
                fill
                sizes="190px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 max-w-[60%]">
              <h2 className="font-display text-[21px] font-bold leading-[1.15]">
                Healthy Smile
                <br />
                Brighter Future
              </h2>
              <p className="mt-2 text-[11.5px] font-medium text-white/90 leading-snug">
                A confident smile boosts your self-esteem and improves your life.
              </p>
              <button
                type="button"
                onClick={() => openBooking('Free Consultation')}
                className="mt-3.5 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-white text-[#0F2442] text-[12px] font-bold shadow-[0_8px_18px_rgba(4,20,54,0.28)] hover:bg-[#F3F8FF] active:scale-[0.98] transition whitespace-nowrap"
              >
                <span>Book Now</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
              </button>
            </div>
          </div>

          <svg
            viewBox="0 0 430 30"
            preserveAspectRatio="none"
            className="absolute bottom-[-1px] inset-x-0 w-full h-[22px] pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 16C130 0 285 28 430 6V30H0V16Z" fill="#FFFFFF" />
          </svg>
        </section>

        {/* ======================== BOOK YOUR APPOINTMENT (INLINE SCHEDULER) ======================== */}
        <section id="booking" className="px-4 pt-5 pb-7 bg-white">
          <div className="text-center">
            <h2 className="font-display text-[22px] font-bold text-[#0F2442]">
              Book Your Appointment
            </h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#4D637E]">
              Choose your preferred date &amp; time
            </p>
          </div>

          {/* 5-Day Date Selector */}
          <div className="mt-4 grid grid-cols-5 gap-2">
            {APPOINTMENT_DAYS.map((item, idx) => {
              const isSelected = selectedDayIdx === idx;
              return (
                <button
                  key={item.iso}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  aria-pressed={isSelected}
                  className={`min-h-[58px] rounded-[16px] flex flex-col items-center justify-center transition ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#238DFF] to-[#085AD1] text-white shadow-[0_8px_18px_-4px_rgba(11,102,228,0.45)]'
                      : 'bg-[#F5F9FF] border border-[#E2EEFC] text-[#0F2442] hover:border-[#B5D3FA]'
                  }`}
                >
                  <span
                    className={`text-[10.5px] font-semibold ${
                      isSelected ? 'text-white/90' : 'text-[#556D8A]'
                    }`}
                  >
                    {item.day}
                  </span>
                  <span className="text-[16px] font-bold tabular-nums leading-tight mt-0.5">
                    {item.date}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 4-Slot Time Selector */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {APPOINTMENT_TIMES.map((slot) => {
              const isSelected = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(slot)}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] rounded-full text-[12px] font-bold tabular-nums transition ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#238DFF] to-[#085AD1] text-white shadow-[0_6px_14px_-4px_rgba(11,102,228,0.45)]'
                      : 'bg-[#F4F8FE] border border-[#E1EDFB] text-[#173256] hover:border-[#B5D3FA]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => openBooking('Dental Consultation')}
            className="mt-4 w-full min-h-[46px] rounded-full bg-gradient-to-b from-[#2790FF] via-[#0B66E4] to-[#0045AD] text-white text-[13.5px] font-semibold shadow-[0_12px_24px_-6px_rgba(11,102,228,0.52)] hover:brightness-105 active:scale-[0.98] transition flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Confirm Booking</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>

        {/* ======================== WHAT OUR PATIENTS SAY ======================== */}
        <section
          id="reviews"
          className="relative px-4 pt-5 pb-7 bg-gradient-to-b from-[#F5F9FF] via-[#EDF5FE] to-white overflow-hidden"
        >
          <div className="text-center">
            <h2 className="font-display text-[22px] font-bold text-[#0F2442]">
              What Our Patients Say
            </h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#4D637E]">
              Real smiles. Real stories.
            </p>
          </div>

          <div className="relative mt-4 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="w-8 h-8 rounded-full bg-white border border-[#DCE8F8] text-[#0F2442] flex items-center justify-center shadow-xs hover:bg-[#EFF6FF] shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.article
                  key={testimonialIdx}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-3 rounded-[20px] bg-white p-3.5 border border-[#E5EFFB] shadow-[0_12px_26px_-10px_rgba(15,36,66,0.12)]"
                >
                  <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#E8F1FD] shrink-0">
                    <Image
                      src={TESTIMONIALS[testimonialIdx].photo}
                      alt={TESTIMONIALS[testimonialIdx].name}
                      fill
                      sizes="56px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-0.5 mb-1" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#F6B933] text-[#F6B933]" />
                      ))}
                    </div>
                    <p className="text-[11.5px] font-medium text-[#1D3352] leading-snug">
                      {TESTIMONIALS[testimonialIdx].quote}
                    </p>
                    <p className="mt-1 text-[11.5px] font-bold text-[#0F2442]">
                      — {TESTIMONIALS[testimonialIdx].name}
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-8 h-8 rounded-full bg-white border border-[#DCE8F8] text-[#0F2442] flex items-center justify-center shadow-xs hover:bg-[#EFF6FF] shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                aria-label={`View review by ${t.name}`}
                onClick={() => setTestimonialIdx(idx)}
                className="p-1"
              >
                <span
                  className={`block rounded-full transition-all ${
                    testimonialIdx === idx ? 'w-2.5 h-2.5 bg-[#0B66E4]' : 'w-2 h-2 bg-[#CBD8EA]'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* ======================== OUR GALLERY (BEFORE & AFTER) ======================== */}
        <section id="gallery" className="relative px-4 pt-3 pb-7 bg-white overflow-hidden">
          <div className="absolute top-2 left-0">
            <LeafAccent className="w-8 h-8" />
          </div>
          <div className="absolute top-2 right-0">
            <LeafAccent flip className="w-8 h-8" />
          </div>

          <div className="relative z-10 text-center">
            <h2 className="font-display text-[22px] font-bold text-[#0F2442]">Our Gallery</h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#4D637E]">
              See the difference for yourself
            </p>
          </div>

          <div className="relative z-10 mt-4 space-y-2.5">
            {GALLERY_CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setCompareSlider(50);
                  setGalleryModalOpen(true);
                }}
                className="w-full grid grid-cols-2 gap-1.5 rounded-[18px] p-1.5 bg-[#F5F9FF] border border-[#E2EEFC] shadow-[0_10px_22px_-10px_rgba(15,36,66,0.12)] hover:border-[#B6D4FA] transition text-left"
              >
                <div className="relative h-[86px] rounded-[13px] overflow-hidden bg-[#ECEFF4]">
                  <Image
                    src={item.beforeImage}
                    alt={`${item.title} before`}
                    fill
                    sizes="180px"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${item.beforeFilter}`}
                  />
                  <span className="absolute top-1.5 left-1.5 rounded-md bg-[#0F2442]/75 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {item.beforeLabel}
                  </span>
                </div>
                <div className="relative h-[86px] rounded-[13px] overflow-hidden bg-[#EEF5FE]">
                  <Image
                    src={item.afterImage}
                    alt={`${item.title} after`}
                    fill
                    sizes="180px"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${item.afterFilter}`}
                  />
                  <span className="absolute top-1.5 left-1.5 rounded-md bg-[#0B66E4] px-2 py-0.5 text-[10px] font-semibold text-white">
                    {item.afterLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setActiveCaseIdx(0);
                setCompareSlider(50);
                setGalleryModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-5 py-2 rounded-full bg-white border border-[#D4E3F7] text-[#0F2442] text-[12px] font-bold shadow-xs hover:bg-[#F3F8FF] active:scale-[0.98] transition whitespace-nowrap"
            >
              <span>View More Photos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* ======================== OUR PRICING (3 COLUMNS) ======================== */}
        <section
          id="pricing"
          className="relative px-3 pt-6 pb-8 bg-gradient-to-b from-[#F2F7FE] via-[#FAFBFD] to-white overflow-hidden"
        >
          <div className="text-center">
            <h2 className="font-display text-[23px] font-bold text-[#0F2442]">Our Pricing</h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#4D637E]">Invest in your smile</p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-[20px] bg-white flex flex-col justify-between overflow-hidden transition ${
                  plan.popular
                    ? 'border-[1.8px] border-[#0B66E4] shadow-[0_16px_32px_-10px_rgba(11,102,228,0.34)] -mt-1.5 pb-2.5'
                    : 'border border-[#E1ECFA] shadow-[0_10px_24px_-10px_rgba(15,36,66,0.12)] pb-2.5'
                }`}
              >
                {plan.popular && (
                  <div className="bg-gradient-to-r from-[#1A84FF] to-[#0B66E4] py-1 text-center text-[10px] font-bold text-white tracking-tight">
                    Most Popular
                  </div>
                )}

                <div className="p-2 flex-1 flex flex-col items-center text-center">
                  <div className="relative w-full h-[64px] rounded-[12px] overflow-hidden bg-[#F2F7FD]">
                    <Image
                      src={plan.image}
                      alt={plan.name}
                      fill
                      sizes="115px"
                      referrerPolicy="no-referrer"
                      className={plan.imgClass}
                    />
                  </div>

                  <div className="mt-2 text-[12px] font-bold text-[#0F2442]">{plan.name}</div>
                  <div className="mt-0.5 text-[17px] font-bold text-[#0F2442] tabular-nums leading-none">
                    {plan.price}
                  </div>
                  <div className="text-[10px] font-medium text-[#5A7290] mt-0.5">{plan.unit}</div>

                  <ul className="mt-2.5 space-y-1.5 text-left w-full px-0.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-1 text-[9.5px] font-semibold text-[#314A6B] leading-tight">
                        <CheckCircle2 className="w-3 h-3 text-[#0B66E4] shrink-0 mt-[1px]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-2 mt-2">
                  <button
                    type="button"
                    onClick={() => openBooking(`${plan.name} (${plan.price}${plan.unit})`)}
                    className={`w-full min-h-[34px] rounded-full text-[10.5px] font-bold flex items-center justify-center gap-1 transition whitespace-nowrap ${
                      plan.popular
                        ? 'bg-gradient-to-b from-[#238DFF] to-[#085AD1] text-white shadow-[0_6px_14px_rgba(11,102,228,0.4)] hover:brightness-105'
                        : 'bg-[#EEF5FE] text-[#0F2442] border border-[#D4E5FA] hover:bg-[#E1EEFD]'
                    }`}
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== FREQUENTLY ASKED QUESTIONS ======================== */}
        <section id="faq" className="px-4 pt-3 pb-7 bg-gradient-to-b from-white to-[#EEF5FE]">
          <div className="text-center">
            <h2 className="font-display text-[21.5px] font-bold text-[#0F2442]">
              Frequently Asked Questions
            </h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#4D637E]">
              Quick answers to common questions
            </p>
          </div>

          <div className="mt-4 space-y-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-[#E3EEFA] shadow-[0_6px_18px_-10px_rgba(15,36,66,0.1)] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[46px] flex items-center justify-between gap-3 px-4 py-2.5 text-left text-[12.5px] font-bold text-[#0F2442] hover:bg-[#F7FBFF] transition"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#0B66E4] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#0B66E4] shrink-0" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        className="px-4 pb-3 pt-1 text-[11.5px] font-medium text-[#465E7C] leading-relaxed border-t border-[#F0F5FC]"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================== CONTACT US & REQUEST A CALLBACK ======================== */}
        <section
          id="contact"
          className="relative bg-gradient-to-b from-[#06245C] via-[#0B50BA] to-[#1173E8] text-white overflow-hidden"
        >
          {/* Top Curve */}
          <svg
            viewBox="0 0 430 34"
            preserveAspectRatio="none"
            className="w-full h-[26px] block pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 0H430V6C305 34 145 30 0 12V0Z" fill="#EEF5FE" />
          </svg>

          <div className="relative px-4 pt-2 pb-6">
            {/* Glowing 3D Tooth on Right */}
            <div
              className="absolute right-[-16px] top-1 w-[170px] h-[170px] pointer-events-none"
              style={{
                WebkitMaskImage: 'radial-gradient(circle at 52% 50%, black 42%, transparent 72%)',
                maskImage: 'radial-gradient(circle at 52% 50%, black 42%, transparent 72%)',
              }}
            >
              <Image
                src={finalToothGlow3d}
                alt="Glowing healthy tooth"
                fill
                sizes="170px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 max-w-[64%]">
              <h2 className="font-display text-[22px] font-bold leading-tight">Contact Us</h2>
              <p className="mt-0.5 text-[11.5px] font-medium text-white/90">
                Get in touch with our dental clinic
              </p>

              <ul className="mt-3.5 space-y-2.5 text-[12px] font-medium">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#8EC8FF] shrink-0" />
                  <a href="tel:+13551234567" className="hover:underline tabular-nums">
                    +1 (355) 123-4567
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#8EC8FF] shrink-0 mt-0.5" />
                  <button
                    type="button"
                    onClick={() => setInfoModal('map')}
                    className="text-left hover:underline leading-snug"
                  >
                    123 Health Street,
                    <br />
                    New York, NY
                  </button>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#8EC8FF] shrink-0" />
                  <a href="mailto:hello@dentalcare.com" className="hover:underline truncate">
                    hello@dentalcare.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Chat on WhatsApp Button */}
            <div className="relative z-10 mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setInfoModal('whatsapp')}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-6 py-2 rounded-full bg-white text-[#0F2442] text-[12.5px] font-bold shadow-[0_10px_22px_rgba(4,20,54,0.28)] hover:bg-[#F3F8FF] active:scale-[0.98] transition whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 fill-[#22C55E] text-[#22C55E]" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>

            {/* Request a Callback Card */}
            <div className="relative z-10 mt-4 rounded-[20px] bg-white/95 text-[#0F2442] p-4 shadow-[0_16px_32px_-8px_rgba(4,20,54,0.32)]">
              <h3 className="text-[14px] font-bold text-[#0F2442]">Request a Callback</h3>

              {callbackSent ? (
                <div className="mt-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-3 flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                  <div className="text-[12px] text-[#065F46]">
                    <div className="font-bold">Callback Scheduled!</div>
                    <p className="mt-0.5">
                      Thank you, {callbackName}. Our front desk will call{' '}
                      <span className="font-semibold tabular-nums">{callbackPhone}</span> within 15 minutes.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="mt-2.5 space-y-2">
                  <div className="relative">
                    <User className="w-4 h-4 text-[#7E96B5] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      aria-label="Full Name for callback"
                      value={callbackName}
                      onChange={(e) => setCallbackName(e.target.value)}
                      className="w-full h-10 rounded-xl border border-[#DCE7F6] bg-[#F7FAFE] pl-9 pr-3 text-[12.5px] text-[#0F2442] placeholder:text-[#7E96B5] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#7E96B5] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      aria-label="Phone Number for callback"
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      className="w-full h-10 rounded-xl border border-[#DCE7F6] bg-[#F7FAFE] pl-9 pr-3 text-[12.5px] text-[#0F2442] placeholder:text-[#7E96B5] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                    />
                  </div>
                  {callbackError && (
                    <p className="text-[11px] font-semibold text-[#C81E1E]" role="alert">
                      {callbackError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full min-h-[40px] rounded-full bg-gradient-to-b from-[#238DFF] to-[#085AD1] text-white text-[12.5px] font-bold shadow-[0_8px_18px_-4px_rgba(11,102,228,0.45)] hover:brightness-105 active:scale-[0.98] transition flex items-center justify-center gap-1.5"
                  >
                    <span>Request Callback</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Transition Wave */}
          <svg
            viewBox="0 0 430 30"
            preserveAspectRatio="none"
            className="w-full h-[24px] block pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 14C135 0 285 28 430 6V30H0V14Z" fill="#EFF5FD" />
          </svg>
        </section>

        {/* ======================== MAP CARD & QUIET FOOTER ======================== */}
        <footer className="relative px-4 pt-3 pb-8 bg-gradient-to-b from-[#EFF5FD] to-[#E2EEFC] text-center overflow-hidden">
          {/* Interactive Map Card */}
          <button
            type="button"
            onClick={() => setInfoModal('map')}
            aria-label="Get clinic directions"
            className="relative w-full h-[112px] rounded-[20px] overflow-hidden border border-white shadow-[0_12px_26px_-10px_rgba(15,36,66,0.16)] block text-left group"
          >
            <ClinicMapArtwork />
            <div className="absolute inset-0 flex items-center justify-between px-5 pointer-events-none">
              <div className="w-9 h-9 rounded-full bg-[#0B66E4] text-white flex items-center justify-center shadow-[0_6px_14px_rgba(11,102,228,0.45)] ring-2 ring-white ml-6">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="rounded-2xl bg-white/95 px-3 py-2 shadow-[0_10px_22px_rgba(15,36,66,0.15)] border border-[#E5EEF9]">
                <div className="text-[11px] font-bold text-[#0F2442] leading-tight">
                  123 Health Street,
                  <br />
                  New York, NY
                </div>
                <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#F1F6FE] px-2.5 py-1 text-[10px] font-bold text-[#0B66E4]">
                  <span>Get Directions</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </button>

          {/* Brand Footer */}
          <div className="relative z-10 mt-6 flex flex-col items-center">
            <div className="flex items-center gap-2">
              <DentalCareLogoMark size={38} />
              <div className="text-left leading-tight">
                <div className="text-[18px] font-bold tracking-tight text-[#0F2442]">
                  Dental<span className="text-[#0B66E4]">Care</span>
                </div>
                <div className="text-[10.5px] font-medium text-[#4A6382]">
                  Healthy Smile, Better Life
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 text-[#0F2442]">
              {[
                { label: 'Facebook', icon: Facebook, href: '#contact' },
                { label: 'Instagram', icon: Instagram, href: '#gallery' },
                { label: 'YouTube', icon: Youtube, href: '#tour' },
                { label: 'Website', icon: Globe, href: '#about' },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white text-[#0F2442] flex items-center justify-center shadow-xs border border-[#DCE8F8] hover:text-[#0B66E4] transition"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <nav aria-label="Footer navigation" className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-semibold text-[#314A6B]">
              <button type="button" onClick={scrollToTop} className="hover:text-[#0B66E4]">
                Home
              </button>
              <span aria-hidden="true">|</span>
              <button type="button" onClick={() => scrollToSection('services')} className="hover:text-[#0B66E4]">
                Services
              </button>
              <span aria-hidden="true">|</span>
              <button type="button" onClick={() => scrollToSection('about')} className="hover:text-[#0B66E4]">
                About
              </button>
              <span aria-hidden="true">|</span>
              <button type="button" onClick={() => scrollToSection('gallery')} className="hover:text-[#0B66E4]">
                Gallery
              </button>
              <span aria-hidden="true">|</span>
              <button type="button" onClick={() => scrollToSection('contact')} className="hover:text-[#0B66E4]">
                Contact
              </button>
            </nav>

            <div className="mt-2.5 flex items-center justify-center gap-2 text-[10px] text-[#5B728F]">
              <span>© 2026 DentalCare. All rights reserved.</span>
              <span aria-hidden="true">·</span>
              <button type="button" onClick={() => setInfoModal('privacy')} className="hover:underline">
                Privacy
              </button>
              <span aria-hidden="true">·</span>
              <button type="button" onClick={() => setInfoModal('terms')} className="hover:underline">
                Terms
              </button>
            </div>
          </div>

          <div className="absolute bottom-2 left-0">
            <LeafAccent className="w-8 h-8 opacity-85" />
          </div>
          <div className="absolute bottom-2 right-0">
            <LeafAccent flip className="w-8 h-8 opacity-85" />
          </div>
        </footer>

        {/* ======================== SEARCH OVERLAY MODAL ======================== */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/60 backdrop-blur-xs flex items-start justify-center p-4 pt-12"
              onClick={() => setSearchOpen(false)}
            >
              <motion.div
                initial={{ y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[400px] rounded-3xl bg-white p-4 shadow-2xl"
              >
                <div className="flex items-center gap-2 border-b border-[#EBF2FA] pb-3">
                  <Search className="w-4 h-4 text-[#0B66E4] shrink-0" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search braces, whitening, implants, FAQs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 text-[13.5px] text-[#0F2442] placeholder:text-[#8CA0B8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="w-8 h-8 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 max-h-[300px] overflow-y-auto space-y-1.5">
                  {filteredSearchItems.length === 0 ? (
                    <p className="py-6 text-center text-[12.5px] text-[#5B728F]">
                      No treatments or answers matched “{searchQuery}”.
                    </p>
                  ) : (
                    filteredSearchItems.slice(0, 6).map((item) => (
                      <button
                        key={`${item.type}-${item.label}`}
                        type="button"
                        onClick={item.action}
                        className="w-full rounded-xl p-2.5 text-left hover:bg-[#F3F8FF] transition flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[10.5px] font-bold text-[#0B66E4]">{item.type}</div>
                          <div className="text-[13px] font-bold text-[#0F2442] truncate">{item.label}</div>
                          <div className="text-[11px] text-[#5B728F] truncate">{item.detail}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8CA6C7] shrink-0 mt-2" />
                      </button>
                    ))
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== SLIDE-OUT MENU DRAWER ======================== */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/55 backdrop-blur-xs flex justify-end"
              onClick={() => setMenuOpen(false)}
            >
              <motion.nav
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                aria-label="Mobile menu"
                className="w-[290px] max-w-[85vw] h-full bg-white p-6 flex flex-col justify-between shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#E9F0FA]">
                    <div className="flex items-center gap-2">
                      <DentalCareLogoMark size={34} />
                      <span className="font-bold text-[15px] text-[#0F2442]">DentalCare</span>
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

                  <div className="mt-4 space-y-1">
                    {[
                      { label: 'Our Services', id: 'services' },
                      { label: 'Meet Our Dentists', id: 'dentists' },
                      { label: 'Why Choose Us', id: 'why-us' },
                      { label: 'Book Appointment', id: 'booking' },
                      { label: 'Before & After Gallery', id: 'gallery' },
                      { label: 'Our Pricing', id: 'pricing' },
                      { label: 'FAQ', id: 'faq' },
                      { label: 'Contact & Map', id: 'contact' },
                    ].map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => scrollToSection(link.id)}
                        className="w-full min-h-[42px] px-3 rounded-xl text-left text-[14px] font-semibold text-[#122A4C] hover:bg-[#EFF6FF] hover:text-[#0B66E4] transition flex items-center justify-between"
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

        {/* ======================== SERVICE DETAIL MODAL ======================== */}
        <AnimatePresence>
          {activeService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
              onClick={() => setActiveService(null)}
            >
              <motion.div
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 36, opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[410px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold text-[#0B66E4]">{activeService.priceHint}</div>
                    <h3 className="mt-0.5 font-display text-[22px] font-bold text-[#0F2442]">
                      {activeService.fullTitle}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    aria-label="Close service details"
                    className="w-9 h-9 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-3 text-[13px] text-[#3B526E] leading-relaxed">
                  {activeService.shortDesc}
                </p>

                <div className="mt-4 flex items-center gap-3 text-[12px] font-semibold text-[#173256] border-y border-[#EDF2FA] py-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0B66E4]" />
                    {activeService.duration}
                  </span>
                  <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0B66E4]" />
                    {activeService.highlight}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openBooking(activeService.fullTitle)}
                  className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#1A84FF] to-[#0052CC] text-white text-[14px] font-semibold shadow-[0_10px_22px_-6px_rgba(11,102,228,0.5)] flex items-center justify-center gap-2"
                >
                  <span>Book {activeService.fullTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== DENTIST BIO MODAL ======================== */}
        <AnimatePresence>
          {activeDentist && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
              onClick={() => setActiveDentist(null)}
            >
              <motion.div
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 36, opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[410px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#DCEBFC] shrink-0">
                      <Image
                        src={activeDentist.photo}
                        alt={activeDentist.name}
                        fill
                        sizes="56px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-[19px] font-bold text-[#0F2442]">
                        {activeDentist.name}
                      </h3>
                      <div className="text-[12px] font-medium text-[#4A6382]">
                        {activeDentist.credential} · {activeDentist.experience}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveDentist(null)}
                    aria-label="Close dentist bio"
                    className="w-9 h-9 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-4 text-[13px] text-[#3B526E] leading-relaxed">{activeDentist.bio}</p>

                <div className="mt-4 pt-3 border-t border-[#EDF2FA] text-[12px] text-[#314A6B] flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#0B66E4] shrink-0" />
                  <span className="font-semibold">{activeDentist.specialties.join(' · ')}</span>
                </div>

                <button
                  type="button"
                  onClick={() => openBooking('Specialist Consultation', activeDentist.name)}
                  className="mt-5 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#1A84FF] to-[#0052CC] text-white text-[14px] font-semibold shadow-md flex items-center justify-center gap-2"
                >
                  <span>Book with {activeDentist.name.split(',')[0]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== VIRTUAL CLINIC TOUR MODAL ======================== */}
        <AnimatePresence>
          {tourOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setTourOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[395px] rounded-3xl overflow-hidden bg-white shadow-2xl"
              >
                <div className="relative h-[240px] w-full bg-[#DCEBFB]">
                  <Image
                    src={TOUR_SLIDES[tourIdx].image}
                    alt={TOUR_SLIDES[tourIdx].title}
                    fill
                    sizes="395px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setTourOpen(false)}
                    aria-label="Close clinic tour"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#0F2442] flex items-center justify-center shadow"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-bold text-[#0B66E4] tabular-nums">
                    Stop {tourIdx + 1} of {TOUR_SLIDES.length}
                  </div>
                  <h3 className="mt-0.5 font-display text-[19px] font-bold text-[#0F2442]">
                    {TOUR_SLIDES[tourIdx].title}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#455C78]">{TOUR_SLIDES[tourIdx].caption}</p>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setTourIdx((prev) => (prev - 1 + TOUR_SLIDES.length) % TOUR_SLIDES.length)}
                      className="min-h-[38px] px-4 rounded-full bg-[#F1F6FE] text-[#0F2442] text-[12px] font-bold flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTourOpen(false);
                        openBooking('Clinic Tour & Consultation');
                      }}
                      className="min-h-[38px] px-4 rounded-full bg-[#0B66E4] text-white text-[12px] font-bold"
                    >
                      Book a Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => setTourIdx((prev) => (prev + 1) % TOUR_SLIDES.length)}
                      className="min-h-[38px] px-4 rounded-full bg-[#F1F6FE] text-[#0F2442] text-[12px] font-bold flex items-center gap-1"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== BEFORE / AFTER GALLERY MODAL ======================== */}
        <AnimatePresence>
          {galleryModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setGalleryModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[395px] rounded-3xl overflow-hidden bg-white shadow-2xl p-5"
              >
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#EDF2FA]">
                  <div>
                    <div className="text-[11px] font-bold text-[#0B66E4]">
                      {GALLERY_CASES[activeCaseIdx].treatment}
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-[#0F2442]">
                      {GALLERY_CASES[activeCaseIdx].title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGalleryModalOpen(false)}
                    aria-label="Close gallery comparison"
                    className="w-9 h-9 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Interactive Split Comparison */}
                <div className="relative mt-4 h-[180px] w-full rounded-2xl overflow-hidden bg-[#EEF5FE] select-none">
                  <Image
                    src={GALLERY_CASES[activeCaseIdx].afterImage}
                    alt="After treatment result"
                    fill
                    sizes="355px"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${GALLERY_CASES[activeCaseIdx].afterFilter}`}
                  />
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - compareSlider}% 0 0)` }}
                  >
                    <Image
                      src={GALLERY_CASES[activeCaseIdx].beforeImage}
                      alt="Before treatment condition"
                      fill
                      sizes="355px"
                      referrerPolicy="no-referrer"
                      className={`object-cover ${GALLERY_CASES[activeCaseIdx].beforeFilter}`}
                    />
                  </div>
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow"
                    style={{ left: `${compareSlider}%` }}
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-[#0F2442]/75 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Before
                  </span>
                  <span className="absolute top-2.5 right-2.5 rounded-md bg-[#0B66E4] px-2 py-0.5 text-[10px] font-semibold text-white">
                    After
                  </span>
                </div>

                <div className="mt-3">
                  <label htmlFor="compare-range" className="sr-only">
                    Slide to compare before and after
                  </label>
                  <input
                    id="compare-range"
                    type="range"
                    min={10}
                    max={90}
                    value={compareSlider}
                    onChange={(e) => setCompareSlider(Number(e.target.value))}
                    className="w-full accent-[#0B66E4]"
                  />
                </div>

                <p className="mt-1 text-[12px] text-[#455C78]">{GALLERY_CASES[activeCaseIdx].summary}</p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {GALLERY_CASES.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setActiveCaseIdx(idx);
                          setCompareSlider(50);
                        }}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold ${
                          activeCaseIdx === idx
                            ? 'bg-[#0B66E4] text-white'
                            : 'bg-[#F1F6FE] text-[#0F2442]'
                        }`}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setGalleryModalOpen(false);
                      openBooking('Smile Makeover Consult');
                    }}
                    className="px-4 py-2 rounded-full bg-[#0F2442] text-white text-[12px] font-bold"
                  >
                    Book Consult
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================== INFO MODAL (MAP / WHATSAPP / LEGAL) ======================== */}
        <AnimatePresence>
          {infoModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#071A3D]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
              onClick={() => setInfoModal(null)}
            >
              <motion.div
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 36, opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[410px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#EDF2FA]">
                  <h3 className="font-display text-[20px] font-bold text-[#0F2442]">
                    {infoModal === 'map' && 'Directions to DentalCare'}
                    {infoModal === 'whatsapp' && 'WhatsApp Patient Desk'}
                    {infoModal === 'privacy' && 'Privacy Policy'}
                    {infoModal === 'terms' && 'Terms of Service'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setInfoModal(null)}
                    aria-label="Close modal"
                    className="w-9 h-9 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {infoModal === 'map' && (
                  <div className="mt-4 space-y-3 text-[13px] text-[#354C69]">
                    <div className="h-[120px] rounded-2xl overflow-hidden border border-[#DCE8F8] relative">
                      <ClinicMapArtwork />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="rounded-xl bg-white px-3 py-1.5 shadow-md text-[11.5px] font-bold text-[#0F2442] flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#0B66E4]" />
                          123 Health Street, New York, NY
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-[#0F2442]">Clinic Hours</div>
                      <p>Mon – Fri: 8:30 AM – 6:30 PM · Sat: 9:00 AM – 3:00 PM</p>
                    </div>
                    <a
                      href="https://maps.google.com/?q=123+Health+Street+New+York+NY"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] rounded-full bg-[#0B66E4] text-white text-[13px] font-semibold flex items-center justify-center gap-2"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}

                {infoModal === 'whatsapp' && (
                  <div className="mt-4 space-y-3 text-[13px] text-[#354C69]">
                    <p>
                      Message our patient coordinator directly on WhatsApp for quick scheduling, insurance checks, or emergency dental guidance.
                    </p>
                    <div className="rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] p-3 text-[#166534] text-[12px] font-medium">
                      WhatsApp Desk: <span className="font-bold tabular-nums">+1 (355) 123-4567</span> (Replies in ~5 mins)
                    </div>
                    <a
                      href="https://wa.me/13551234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] rounded-full bg-[#16A34A] text-white text-[13px] font-semibold flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue to WhatsApp</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}

                {infoModal === 'privacy' && (
                  <p className="mt-4 text-[13px] text-[#3B526E] leading-relaxed">
                    DentalCare protects your clinical and contact information in strict accordance with HIPAA privacy standards. Your details are used solely to coordinate your dental visits.
                  </p>
                )}

                {infoModal === 'terms' && (
                  <p className="mt-4 text-[13px] text-[#3B526E] leading-relaxed">
                    Appointments may be rescheduled up to 24 hours in advance at no fee. Written treatment estimates and insurance breakdowns are provided before any clinical procedure.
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
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[420px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EDF2FA]">
                  <div>
                    <div className="text-[11px] font-bold text-[#0B66E4]">DentalCare Scheduling</div>
                    <h3 className="font-display text-[21px] font-bold text-[#0F2442]">
                      {bookingConfirmed ? 'Appointment Confirmed' : 'Complete Your Booking'}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingOpen(false)}
                    aria-label="Close booking dialog"
                    className="w-9 h-9 rounded-full bg-[#F2F6FC] text-[#0F2442] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {bookingConfirmed ? (
                  <div className="py-5 text-center">
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#E8F4FF] text-[#0B66E4] flex items-center justify-center">
                      <Check className="w-7 h-7 stroke-[2.5]" />
                    </div>
                    <h4 className="mt-3.5 font-display text-[19px] font-bold text-[#0F2442]">
                      See you soon, {bookingName}!
                    </h4>
                    <p className="mt-2 text-[12.5px] text-[#455C78] leading-relaxed">
                      Requested <span className="font-bold text-[#0F2442]">{bookingService}</span> with{' '}
                      <span className="font-bold text-[#0F2442]">{bookingDoctor}</span> on{' '}
                      <span className="font-bold text-[#0F2442] tabular-nums">
                        {activeDay.day} {activeDay.date} Dec at {selectedTime}
                      </span>
                      . Confirmation sent to <span className="font-semibold">{bookingContact}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBookingOpen(false)}
                      className="mt-5 w-full min-h-[44px] rounded-full bg-[#0B66E4] text-white text-[13.5px] font-semibold"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="mt-4 space-y-3">
                    <div className="rounded-xl bg-[#F4F8FE] border border-[#DCE8F8] px-3 py-2 text-[12px] font-semibold text-[#173256] flex items-center justify-between">
                      <span>Selected Slot:</span>
                      <span className="text-[#0B66E4] tabular-nums">
                        {activeDay.day}, Dec {activeDay.date} · {selectedTime}
                      </span>
                    </div>

                    <div>
                      <label htmlFor="bk-service" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                        Treatment
                      </label>
                      <select
                        id="bk-service"
                        value={bookingService}
                        onChange={(e) => setBookingService(e.target.value)}
                        className="w-full h-10 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3 text-[12.5px] font-medium text-[#0F2442] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                      >
                        <option value="General Consultation">General Consultation</option>
                        <option value="Orthodontics & Braces">Orthodontics &amp; Braces</option>
                        <option value="Teeth Whitening">Teeth Whitening</option>
                        <option value="Dental Implants">Dental Implants</option>
                        <option value="Veneers & Aesthetics">Veneers &amp; Aesthetics</option>
                        <option value="Orthodontics ($499/month)">Orthodontics ($499/month)</option>
                        <option value="Implants ($2,499/implant)">Implants ($2,499/implant)</option>
                        <option value="Veneers ($1,299/tooth)">Veneers ($1,299/tooth)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bk-doctor" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                        Preferred Dentist
                      </label>
                      <select
                        id="bk-doctor"
                        value={bookingDoctor}
                        onChange={(e) => setBookingDoctor(e.target.value)}
                        className="w-full h-10 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3 text-[12.5px] font-medium text-[#0F2442] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                      >
                        <option value="Any Available Specialist">Any Available Specialist</option>
                        {DENTISTS.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bk-name" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                        Full Name
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        placeholder="e.g. Sarah Miller"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        className="w-full h-10 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3 text-[12.5px] text-[#0F2442] placeholder:text-[#8CA0B8] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                      />
                    </div>

                    <div>
                      <label htmlFor="bk-contact" className="block text-[12px] font-bold text-[#142C4E] mb-1">
                        Phone or Email
                      </label>
                      <input
                        id="bk-contact"
                        type="text"
                        placeholder="+1 (355) 000-0000 or email"
                        value={bookingContact}
                        onChange={(e) => setBookingContact(e.target.value)}
                        className="w-full h-10 rounded-xl border border-[#D4E2F4] bg-[#F8FBFF] px-3 text-[12.5px] text-[#0F2442] placeholder:text-[#8CA0B8] focus:outline-none focus:ring-2 focus:ring-[#0B66E4]"
                      />
                    </div>

                    {bookingError && (
                      <p className="text-[11.5px] font-semibold text-[#C81E1E]" role="alert">
                        {bookingError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-2 w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#1A84FF] via-[#0B66E4] to-[#0049B8] text-white text-[13.5px] font-semibold shadow-[0_10px_24px_-4px_rgba(11,102,228,0.48)] hover:brightness-105 active:scale-[0.98] transition flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Confirm Appointment</span>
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
