import React from 'react';
import {
  AlertCircle,
  Cpu,
  Database,
  Globe,
  Leaf,
  Lock,
  Sparkles,
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="card-surface p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#166534]">
          <Leaf className="h-3.5 w-3.5 text-[#22C55E]" />
          Think Green. Scan Smart. Waste Less.
        </div>
        <h2 className="mt-3 text-2xl font-extrabold text-[#14532D] sm:text-3xl">
          About WasteWise AI
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#64748B] sm:text-base">
          WasteWise AI is an open, browser-based environmental utility created to help students,
          households, and campuses reduce contamination in recycling bins and safely handle
          hazardous items like batteries and e-waste.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card-surface p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534]">
            <Cpu className="h-5 w-5" />
            <h3 className="text-base font-bold">Client-Side TensorFlow.js Architecture</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#64748B]">
            Images uploaded to the AI Waste Scanner are processed directly inside your browser
            using TensorFlow.js and a Teachable Machine classification model. No image files are
            sent to an external server, and predictions are never faked when model weights are
            absent.
          </p>
        </div>

        <div className="card-surface p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534]">
            <Database className="h-5 w-5" />
            <h3 className="text-base font-bold">LocalStorage Persistence</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#64748B]">
            Scan history, dashboard analytics, preferences, quiz progress, and self-reported Eco
            Points are stored in your browser&apos;s LocalStorage with no user accounts or personal
            information required.
          </p>
        </div>

        <div className="card-surface p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534]">
            <Lock className="h-5 w-5" />
            <h3 className="text-base font-bold">Privacy & Security Approach</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#64748B]">
            WasteWise AI runs as a static web application with no hardcoded API keys, strict file
            type and size checks on image uploads, and safe plain-text rendering. Users can wipe all
            stored browser data at any time in Settings.
          </p>
        </div>

        <div className="card-surface p-6 space-y-2">
          <div className="flex items-center gap-2 text-[#166534]">
            <Globe className="h-5 w-5" />
            <h3 className="text-base font-bold">Designed for Static Deployment</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#64748B]">
            Built with React, TypeScript, Vite, Tailwind CSS, Recharts, and HashRouter so it can
            be deployed cleanly to GitHub Pages with zero backend hosting costs.
          </p>
        </div>
      </div>

      <div className="card-surface border-amber-200 bg-amber-50/50 p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="space-y-2 text-sm text-amber-950">
            <h3 className="font-bold">Known Limitations & Responsible Use</h3>
            <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-amber-900">
              <li>
                Image classification accuracy depends on lighting, background clarity, and the
                Teachable Machine training dataset placed in{' '}
                <code className="rounded bg-amber-100 px-1">public/models/wastewise/</code>.
              </li>
              <li>
                AI predictions are estimates—always verify local municipal recycling rules, as
                accepted plastics and glass rules differ by city.
              </li>
              <li>
                The WasteWise Assistant uses a transparent, rule-based local knowledge base rather
                than a cloud generative AI model.
              </li>
              <li>
                Eco Points are self-reported locally for personal motivation and are not
                independently verified.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card-surface flex items-center gap-3 p-5 text-xs text-[#64748B]">
        <Sparkles className="h-4 w-4 shrink-0 text-[#22C55E]" />
        <span>
          Open-source educational MVP suitable for college demonstrations, hackathons, and public
          sustainability awareness.
        </span>
      </div>
    </div>
  );
};
