export interface DepartmentItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  iconName:
    | 'HeartPulse'
    | 'Brain'
    | 'Bone'
    | 'Baby'
    | 'Stethoscope'
    | 'Activity'
    | 'Wind'
    | 'ShieldPlus'
    | 'Eye'
    | 'Ear'
    | 'Sparkles'
    | 'Droplets';
  doctorsCount: number;
  services: string[];
}

export interface DoctorItem {
  id: string;
  slug: string;
  name: string;
  specialty: string;
  departmentSlug: string;
  qualification: string;
  experienceYears: number;
  consultationFee: number;
  rating: number;
  reviewCount: number;
  availabilityBadge: string;
  availabilityHours: string;
  image: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Activity' | 'HeartHandshake' | 'Scan' | 'Pill' | 'FlaskConical' | 'BedDouble';
}

export interface HealthPackageItem {
  id: string;
  name: string;
  originalPrice: number;
  discountedPrice: number;
  testsCount: number;
  popular?: boolean;
  highlights: string[];
}

export interface PatientReview {
  id: string;
  patientName: string;
  city: string;
  department: string;
  rating: number;
  quote: string;
  image: string;
}

export interface HealthArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOSPITAL_INFO = {
  name: 'ABC Hospital',
  tagline: 'Advanced Care. Better Lives.',
  partner: 'STIF AI',
  partnerTagline: 'Smarter Together',
  phoneDisplay: '+91 98765 43210 (Demo)',
  emergencyDisplay: '1066 / +91 98765 00108 (Demo)',
  email: 'support@abchospital.demo',
  address: 'ABC Hospital, Tech Park Road, Chennai - 600097 (Demo)',
  demoDisclaimer:
    'Demonstration Platform — Fictional hospital, doctor & operational data. No live patient communications are transmitted.',
};

export const HERO_STATS = [
  { label: 'Specialist Doctors', value: 24, suffix: '+', icon: 'Stethoscope' as const },
  { label: 'Medical Departments', value: 12, suffix: '', icon: 'Building2' as const },
  { label: 'Happy Patients', value: 50, suffix: 'K+', icon: 'Heart' as const },
  { label: 'Emergency Care', value: 24, suffix: '/7', icon: 'Clock' as const },
];

export const KEY_DIGITAL_SERVICES = [
  {
    id: 'online-booking',
    title: 'Online Booking',
    subtitle: 'Instant slot requests',
    icon: 'CalendarCheck' as const,
    href: '/appointments/book',
  },
  {
    id: 'whatsapp-assistant',
    title: 'WhatsApp Assistant',
    subtitle: '7-in-1 EN/TE/HI bot',
    icon: 'MessageCircle' as const,
    href: '/whatsapp-demo',
  },
  {
    id: 'ai-website-assistant',
    title: 'AI Website Assistant',
    subtitle: 'Guided care concierge',
    icon: 'Bot' as const,
    href: '#ai-assistant',
  },
  {
    id: 'manage-appointments',
    title: 'Manage Appointments',
    subtitle: 'View, reschedule, cancel',
    icon: 'ClipboardList' as const,
    href: '/appointments/manage',
  },
  {
    id: 'request-callback',
    title: 'Request Callback',
    subtitle: 'Priority reception desk',
    icon: 'PhoneCall' as const,
    href: '/contact',
  },
  {
    id: 'feedback-support',
    title: 'Feedback & Support',
    subtitle: 'Patient experience care',
    icon: 'MessageSquareHeart' as const,
    href: '/feedback',
  },
];

export const MEDICAL_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept-1',
    slug: 'cardiology',
    name: 'Cardiology',
    shortDescription: 'Interventional heart care, angiography, echocardiography & cardiac ICU.',
    iconName: 'HeartPulse',
    doctorsCount: 3,
    services: ['Angiography', 'Angioplasty', 'Heart Failure Care', 'Preventive Cardiology'],
  },
  {
    id: 'dept-2',
    slug: 'neurology',
    name: 'Neurology',
    shortDescription: '24/7 stroke unit, epilepsy clinic, neuro-rehabilitation & brain mapping.',
    iconName: 'Brain',
    doctorsCount: 2,
    services: ['Stroke Care', 'EEG & EMG Lab', 'Movement Disorders', 'Migraine Clinic'],
  },
  {
    id: 'dept-3',
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    shortDescription: 'Robotic joint replacement, arthroscopy & spine precision care.',
    iconName: 'Bone',
    doctorsCount: 2,
    services: ['Joint Replacement', 'Sports Medicine', 'Spine Surgery', 'Trauma Care'],
  },
  {
    id: 'dept-4',
    slug: 'gynaecology',
    name: 'Gynaecology',
    shortDescription: 'Maternal-fetal medicine, minimally invasive surgery & wellness.',
    iconName: 'HeartPulse',
    doctorsCount: 2,
    services: ['High-Risk Obstetrics', 'Laparoscopic Care', 'Fertility Guidance', 'PCOS Clinic'],
  },
  {
    id: 'dept-5',
    slug: 'paediatrics',
    name: 'Paediatrics',
    shortDescription: 'Level-III NICU, child growth tracking & immunization programs.',
    iconName: 'Baby',
    doctorsCount: 2,
    services: ['Neonatal ICU', 'Immunization', 'Adolescent Health', 'Paediatric Asthma'],
  },
  {
    id: 'dept-6',
    slug: 'general-medicine',
    name: 'General Medicine',
    shortDescription: 'Comprehensive internal medicine, diabetes & chronic care management.',
    iconName: 'Stethoscope',
    doctorsCount: 3,
    services: ['Diabetes Clinic', 'Hypertension Care', 'Infectious Diseases', 'Geriatrics'],
  },
  {
    id: 'dept-7',
    slug: 'pulmonology',
    name: 'Pulmonology',
    shortDescription: 'Sleep apnea lab, bronchoscopy & respiratory intensive support.',
    iconName: 'Wind',
    doctorsCount: 2,
    services: ['Sleep Study', 'Asthma & COPD', 'Bronchoscopy', 'Critical Respiratory Care'],
  },
  {
    id: 'dept-8',
    slug: 'gastroenterology',
    name: 'Gastroenterology',
    shortDescription: 'Therapeutic endoscopy, hepatology & digestive wellness.',
    iconName: 'Activity',
    doctorsCount: 2,
    services: ['Endoscopy Suite', 'Liver Clinic', 'IBD Care', 'GI Motility'],
  },
  {
    id: 'dept-9',
    slug: 'urology',
    name: 'Urology',
    shortDescription: 'Laser lithotripsy, reconstructive urology & prostate health.',
    iconName: 'Droplets',
    doctorsCount: 2,
    services: ['Laser Stone Care', 'Uro-Oncology', 'Renal Health', 'Minimally Invasive Care'],
  },
  {
    id: 'dept-10',
    slug: 'dermatology',
    name: 'Dermatology',
    shortDescription: 'Clinical dermatology, allergy testing & laser skin therapies.',
    iconName: 'Sparkles',
    doctorsCount: 2,
    services: ['Clinical Dermatology', 'Dermatoscopy', 'Allergy Patch Test', 'Laser Suite'],
  },
  {
    id: 'dept-11',
    slug: 'ophthalmology',
    name: 'Ophthalmology',
    shortDescription: 'Micro-incision cataract surgery, retina care & glaucoma screening.',
    iconName: 'Eye',
    doctorsCount: 1,
    services: ['Cataract Suite', 'Retina Clinic', 'Glaucoma Care', 'Paediatric Vision'],
  },
  {
    id: 'dept-12',
    slug: 'ent',
    name: 'ENT & Head Neck',
    shortDescription: 'Endoscopic sinus surgery, audiology & cochlear implant support.',
    iconName: 'Ear',
    doctorsCount: 1,
    services: ['Sinus Endoscopy', 'Audiology Lab', 'Vertigo Clinic', 'Voice Care'],
  },
];

export const FEATURED_DOCTORS: DoctorItem[] = [
  {
    id: 'doc-1',
    slug: 'dr-aarav-menon',
    name: 'Dr. Aarav Menon',
    specialty: 'Senior Cardiologist',
    departmentSlug: 'cardiology',
    qualification: 'MBBS, MD (Cardiology), DM',
    experienceYears: 14,
    consultationFee: 800,
    rating: 4.9,
    reviewCount: 326,
    availabilityBadge: 'Available Today',
    availabilityHours: 'Mon – Sat · 09:00 AM – 02:30 PM',
    image: '/assets/doctor-aarav.jpg',
  },
  {
    id: 'doc-2',
    slug: 'dr-kavya-rao',
    name: 'Dr. Kavya Rao',
    specialty: 'Senior Neurologist',
    departmentSlug: 'neurology',
    qualification: 'MBBS, MD, DM (Neurology)',
    experienceYears: 11,
    consultationFee: 750,
    rating: 4.9,
    reviewCount: 284,
    availabilityBadge: 'Available Today',
    availabilityHours: 'Mon – Sat · 10:00 AM – 04:00 PM',
    image: '/assets/doctor-kavya.jpg',
  },
  {
    id: 'doc-3',
    slug: 'dr-rohan-iyer',
    name: 'Dr. Rohan Iyer',
    specialty: 'Orthopaedic Surgeon',
    departmentSlug: 'orthopaedics',
    qualification: 'MBBS, MS (Ortho), Fellowship Joint Care',
    experienceYears: 12,
    consultationFee: 700,
    rating: 4.8,
    reviewCount: 219,
    availabilityBadge: 'Next: Tomorrow',
    availabilityHours: 'Tue – Sun · 09:30 AM – 03:00 PM',
    image: '/assets/doctor-rohan.jpg',
  },
];

export const HOSPITAL_FACILITIES: FacilityItem[] = [
  {
    id: 'fac-1',
    title: 'Modular Operation Theatres',
    description: 'Laminar airflow hybrid robotic suites with live intraoperative telemetry.',
    iconName: 'Activity',
  },
  {
    id: 'fac-2',
    title: 'ICU & Critical Care',
    description: '48-bed multi-organ intensive care with 1:1 intensivist monitoring.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'fac-3',
    title: 'Advanced Diagnostics',
    description: '3T MRI, 256-slice CT, digital mammography & AI-assisted imaging.',
    iconName: 'Scan',
  },
  {
    id: 'fac-4',
    title: '24/7 Pharmacy',
    description: 'Round-the-clock barcoded dispensing and cold-chain biologics.',
    iconName: 'Pill',
  },
  {
    id: 'fac-5',
    title: 'NABL-Grade Laboratory',
    description: 'Automated pathology and molecular testing with rapid portal reporting.',
    iconName: 'FlaskConical',
  },
  {
    id: 'fac-6',
    title: 'Smart In-Patient Suites',
    description: 'Ergonomic healing rooms with bedside digital nurse call & family comfort.',
    iconName: 'BedDouble',
  },
];

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Book Appointment',
    description: 'Choose specialty, doctor & preferred slot via Web, WhatsApp, or AI.',
  },
  {
    step: '02',
    title: 'Get Confirmation',
    description: 'Reception verifies availability & sends instant channel confirmation.',
  },
  {
    step: '03',
    title: 'Visit Hospital',
    description: 'Smooth check-in at smart reception desks with zero paper clutter.',
  },
  {
    step: '04',
    title: 'Consult Doctor',
    description: 'Focused specialist consultation backed by unified digital records.',
  },
  {
    step: '05',
    title: 'Follow-up & Care',
    description: 'Automated reminders, callback support & continuous feedback care.',
  },
];

export const HEALTH_PACKAGES: HealthPackageItem[] = [
  {
    id: 'pkg-basic',
    name: 'Basic Health Checkup',
    originalPrice: 1999,
    discountedPrice: 1499,
    testsCount: 32,
    highlights: [
      'Complete Blood Count & ESR',
      'Fasting Blood Glucose & HbA1c',
      'Lipid & Liver Function Panel',
      'Physician Consultation Included',
    ],
  },
  {
    id: 'pkg-executive',
    name: 'Executive Full-Body Checkup',
    originalPrice: 5999,
    discountedPrice: 3999,
    testsCount: 68,
    popular: true,
    highlights: [
      'Cardiac ECG & Chest X-Ray',
      'Thyroid, Kidney & Vitamin Profile',
      'Ultrasound Abdomen & Pelvis',
      'Senior Specialist Review',
    ],
  },
  {
    id: 'pkg-cardiac',
    name: 'Comprehensive Cardiac Package',
    originalPrice: 7999,
    discountedPrice: 5999,
    testsCount: 45,
    highlights: [
      '2D Echocardiogram & TMT Stress Test',
      'High-Sensitivity Troponin & Lipid Risk',
      'Pulmonary Function Screening',
      'Cardiologist Consultation',
    ],
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patientName: 'Priya S.',
    city: 'Chennai, India (Demo)',
    department: 'Cardiology',
    rating: 5,
    quote:
      'Excellent care and very supportive staff. The digital booking and WhatsApp updates made my father’s cardiology consultation completely seamless.',
    image: '/assets/patient-priya.jpg',
  },
  {
    id: 'rev-2',
    patientName: 'Karthik V.',
    city: 'Hyderabad, India (Demo)',
    department: 'Orthopaedics',
    rating: 5,
    quote:
      'From asking the AI assistant for doctor timings to reception check-in, everything worked effortlessly. Truly modern hospitality in healthcare.',
    image: '/assets/patient-priya.jpg',
  },
  {
    id: 'rev-3',
    patientName: 'Ananya R.',
    city: 'Bengaluru, India (Demo)',
    department: 'Neurology',
    rating: 5,
    quote:
      'Dr. Kavya Rao spent time explaining every scan in plain language. The hospital environment feels calm, clean, and reassuring.',
    image: '/assets/patient-priya.jpg',
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'art-1',
    title: 'How to Keep Your Heart Healthy After 35',
    category: 'Cardiology',
    readTime: '5 min read',
    excerpt:
      'Practical preventive metrics — blood pressure, lipid balance, sleep recovery, and when to schedule a baseline echocardiogram.',
    image: '/assets/article-heart.jpg',
  },
  {
    id: 'art-2',
    title: 'Brain Health & Early Stroke Warning Signs',
    category: 'Neurology',
    readTime: '6 min read',
    excerpt:
      'Understanding neuroplasticity, daily vascular habits, and the golden-hour F.A.S.T. recognition checklist.',
    image: '/assets/article-brain.jpg',
  },
  {
    id: 'art-3',
    title: 'Ergonomic Posture & Long-Term Joint Care',
    category: 'Orthopaedics',
    readTime: '4 min read',
    excerpt:
      'Protecting cervical alignment and knee cartilage during desk-heavy workweeks with targeted mobility habits.',
    image: '/assets/article-spine.jpg',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How can I book an appointment at ABC Hospital?',
    answer:
      'You can request an appointment online through our booking portal, via the 7-in-1 WhatsApp Digital Assistant, or by asking the Website AI Assistant. Our reception desk verifies doctor availability and confirms your slot.',
  },
  {
    id: 'faq-2',
    question: 'Can I reschedule or cancel my confirmed appointment?',
    answer:
      'Yes. Use the Manage Appointments portal (verified with your appointment reference and registered mobile verification) or message our WhatsApp assistant to reschedule or cancel without hassle.',
  },
  {
    id: 'faq-3',
    question: 'Do you support cashless health insurance and preventive packages?',
    answer:
      'ABC Hospital partners with major healthcare TPAs and corporate health insurers for cashless admissions, alongside transparent preventive health checkup packages.',
  },
  {
    id: 'faq-4',
    question: 'What are the hospital visiting hours and emergency timings?',
    answer:
      'Outpatient consultations run Monday through Saturday from 08:30 AM to 08:00 PM (selected Sunday clinics available). Emergency, Trauma, ICU, and Pharmacy operate 24/7.',
  },
];
