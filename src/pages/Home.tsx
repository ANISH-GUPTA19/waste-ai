import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Globe2,
  Leaf,
  Recycle,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryIcon } from '../components/common/CategoryBadge';
import { HeroIllustration } from '../components/common/HeroIllustration';
import { WASTE_CATEGORIES } from '../data/wasteCategories';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Upload a waste photograph',
    description: 'Drag and drop or select a clear photo of an everyday bottle, box, peel, or gadget.',
    icon: Upload,
  },
  {
    step: '02',
    title: 'AI identifies its category',
    description: 'Our browser-based TensorFlow.js classifier analyzes visual features locally with confidence scoring.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Get disposal recommendations',
    description: 'Receive preparation steps, reuse ideas, safety precautions, and facility guidance.',
    icon: BookOpen,
  },
  {
    step: '04',
    title: 'Take responsible action',
    description: 'Sort correctly, log real-world sustainable actions for Eco Points, and track progress.',
    icon: CheckCircle2,
  },
];

const CORE_FEATURES = [
  {
    title: 'In-Browser AI Classification',
    description:
      'Runs directly in your browser using TensorFlow.js with Teachable Machine support—no external backend or image uploads required.',
    icon: Camera,
  },
  {
    title: '7-Stream Smart Disposal Guide',
    description:
      'Detailed preparation, reuse, and safety instructions across Plastic, Paper, Cardboard, Glass, Metal, Organic Waste, and E-Waste.',
    icon: Recycle,
  },
  {
    title: 'Honest Local Analytics',
    description:
      'Interactive charts calculate your real scan history and self-reported eco actions directly from LocalStorage.',
    icon: Globe2,
  },
  {
    title: 'Privacy-First & Accessible',
    description:
      'Zero user tracking, zero personal data collection, and clean accessible interfaces designed for students and households.',
    icon: ShieldCheck,
  },
];

const VERIFIED_ENVIRONMENTAL_STATS = [
  {
    value: '2.1B tonnes',
    label: 'Global municipal solid waste generated in 2020',
    source: 'UNEP & ISWA — Global Waste Management Outlook 2024',
  },
  {
    value: '~38%',
    label: 'Share of 2020 global municipal waste disposed of inadequately (open dumping or burning)',
    source: 'UNEP & ISWA — Global Waste Management Outlook 2024',
  },
  {
    value: '~95%',
    label: 'Energy saved by recycling aluminum vs. producing new aluminum from virgin ore',
    source: 'U.S. EPA & The Aluminum Association',
  },
];

export const Home: React.FC = () => {
  return (
    <div className="space-y-14 pb-8">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="card-surface overflow-hidden bg-gradient-to-br from-white via-white to-[#F0FDF4] p-6 sm:p-10"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/30 bg-[#F0FDF4] px-3.5 py-1.5 text-xs font-semibold text-[#166534]">
              <Leaf className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
              Think Green. Scan Smart. Waste Less.
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#14532D] sm:text-4xl lg:text-[42px]">
              Turn Your Waste Into a Better Future.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              Identify waste intelligently, discover smarter disposal methods, and take a meaningful
              step towards a cleaner planet.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/scanner" className="btn-primary px-6 py-3 text-base">
                <Camera className="h-5 w-5" aria-hidden="true" />
                Scan Your Waste
              </Link>
              <Link to="/disposal-guide" className="btn-secondary px-6 py-3 text-base">
                <BookOpen className="h-5 w-5 text-[#166534]" aria-hidden="true" />
                Explore Disposal Guide
              </Link>
            </div>

            <p className="text-xs text-[#64748B]">
              Built for students, households, and campuses. Runs privately in your browser.
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </motion.section>

      {/* Environmental Statistics (Verified Global Sources) */}
      <section aria-labelledby="env-stats-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="env-stats-heading" className="text-xl font-bold text-[#14532D]">
            Why Smart Segregation Matters
          </h3>
          <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#64748B]">
            Cited Environmental Data
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {VERIFIED_ENVIRONMENTAL_STATS.map((stat) => (
            <div key={stat.label} className="card-surface flex flex-col justify-between p-6">
              <div>
                <p className="text-3xl font-extrabold text-[#166534]">{stat.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#172B22]">{stat.label}</p>
              </div>
              <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs font-medium text-[#64748B]">
                Source: {stat.source}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h3 id="how-it-works-heading" className="text-2xl font-bold text-[#14532D]">
            How WasteWise AI Works
          </h3>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Four practical steps from uncertain trash to responsible sorting.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="card-surface-hover flex flex-col p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#166534]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold tracking-wider text-[#64748B]">
                    STEP {item.step}
                  </span>
                </div>
                <h4 className="mt-4 text-base font-semibold text-[#172B22]">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Features */}
      <section aria-labelledby="features-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h3 id="features-heading" className="text-2xl font-bold text-[#14532D]">
            Designed for Real-World Impact
          </h3>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Every module prioritizes practical utility, honest AI transparency, and zero clutter.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {CORE_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="card-surface flex items-start gap-4 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#166534] text-[#22C55E]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#172B22]">{feature.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Waste Categories Preview */}
      <section aria-labelledby="categories-preview-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 id="categories-preview-heading" className="text-2xl font-bold text-[#14532D]">
              Supported Waste Categories
            </h3>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Explore preparation, reuse, and disposal precautions across all 7 categories.
            </p>
          </div>
          <Link
            to="/disposal-guide"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534] hover:underline"
          >
            View full guide
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WASTE_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/disposal-guide?category=${cat.id}`}
              className="card-surface-hover flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${cat.badgeBg} ${cat.badgeText}`}
                  >
                    <CategoryIcon categoryId={cat.id} className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cat.badgeBg} ${cat.badgeText}`}
                  >
                    {cat.shortTag}
                  </span>
                </div>
                <h4 className="mt-4 text-base font-bold text-[#172B22]">{cat.name}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{cat.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#166534]">
                Read disposal rules
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Environmental Impact & Call-to-Action */}
      <section className="rounded-3xl bg-[#14532D] p-8 text-white shadow-elevated sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#22C55E]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Everyday Sustainability Action
            </div>
            <h3 className="text-2xl font-bold sm:text-3xl">
              Better sorting keeps recyclables clean and hazardous e-waste out of landfills.
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-emerald-100 sm:text-base">
              Start by scanning an item, explore safe disposal rules for your household or campus,
              and test your knowledge with our interactive Sustainability Quiz.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <Link
              to="/scanner"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-5 py-3 text-sm font-bold text-[#14532D] transition hover:bg-emerald-400"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Launch AI Scanner
            </Link>
            <Link
              to="/learning-center"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Take Sustainability Quiz
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-[#166534]" aria-hidden="true" />
            <span className="font-semibold text-[#172B22]">WasteWise AI</span>
            <span>— Think Green. Scan Smart. Waste Less.</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/disposal-guide" className="hover:text-[#166534] hover:underline">
              Disposal Guide
            </Link>
            <Link to="/learning-center" className="hover:text-[#166534] hover:underline">
              Learning Center
            </Link>
            <Link to="/about" className="hover:text-[#166534] hover:underline">
              About & Limitations
            </Link>
            <Link to="/settings" className="hover:text-[#166534] hover:underline">
              Data & Settings
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
