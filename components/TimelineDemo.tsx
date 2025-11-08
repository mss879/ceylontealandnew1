"use client";
import React, { useState } from "react";
import { Timeline } from "@/components/ui/timeline";

export default function TimelineDemo() {
  const [showAll, setShowAll] = useState(false);
  
  const data = [
    {
      title: "1824 & 1852",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Foundations
          </p>
          <div className="relative rounded-xl p-5 md:p-6 overflow-hidden group transition duration-300 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.65)] backdrop-blur-sm border will-change-transform hover:-translate-y-0.5 bg-black border-white/20">
            <div className="relative space-y-4">
              <h4 className="font-semibold tracking-tight text-sm md:text-base text-slate-100 group-hover:text-white">
                Foundations
              </h4>
              <div className="prose prose-xs md:prose-sm max-w-none prose-invert leading-relaxed text-slate-300">
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    <span className="font-medium">1824 – Peradeniya:</span> First tea plants from China grown at the Royal Botanical Gardens.
                  </li>
                  <li>
                    <span className="font-medium">1852 – James Taylor:</span> Arrives at Loolecondera; later pioneers disciplined estate tea.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "1867–1873",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Birth of the Industry
          </p>
          <div className="relative rounded-xl p-5 md:p-6 overflow-hidden group transition duration-300 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.65)] backdrop-blur-sm border will-change-transform hover:-translate-y-0.5 bg-black border-white/20">
            <div className="relative space-y-4">
              <h4 className="font-semibold tracking-tight text-sm md:text-base text-slate-100 group-hover:text-white">
                Industry Birth & Coffee Decline
              </h4>
              <div className="prose prose-xs md:prose-sm max-w-none prose-invert leading-relaxed text-slate-300">
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    <span className="font-medium">1867 – Loolecondera:</span> ~19‑acre commercial planting validates scalability.
                  </li>
                  <li>
                    <span className="font-medium">1869–1870s – Coffee Leaf Rust:</span> Devastates coffee; estates pivot to tea.
                  </li>
                  <li>
                    <span className="font-medium">1872 – Factory:</span> First fully equipped tea factory at Loolecondera.
                  </li>
                  <li>
                    <span className="font-medium">1873 – First Export:</span> 23 lb of Ceylon tea shipped to London.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "1883–1890s",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Auctions & Global Reach
          </p>
          <div className="relative rounded-xl p-5 md:p-6 overflow-hidden group transition duration-300 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.65)] backdrop-blur-sm border will-change-transform hover:-translate-y-0.5 bg-black border-white/20">
            <div className="relative space-y-4">
              <h4 className="font-semibold tracking-tight text-sm md:text-base text-slate-100 group-hover:text-white">
                Auctions & Brand Reach
              </h4>
              <div className="prose prose-xs md:prose-sm max-w-none prose-invert leading-relaxed text-slate-300">
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    <span className="font-medium">1883 – Colombo Auction:</span> Establishes price‑discovery hub for international trade.
                  </li>
                  <li>
                    <span className="font-medium">1890s – Global Brand:</span> "Ceylon Tea" gains mass‑market presence via world fairs & retail.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "1925 & 1965",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Science & Export Leadership
          </p>
          <div className="relative rounded-xl p-5 md:p-6 overflow-hidden group transition duration-300 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.65)] backdrop-blur-sm border will-change-transform hover:-translate-y-0.5 bg-black border-white/20">
            <div className="relative space-y-4">
              <h4 className="font-semibold tracking-tight text-sm md:text-base text-slate-100 group-hover:text-white">
                Science & Leadership
              </h4>
              <div className="prose prose-xs md:prose-sm max-w-none prose-invert leading-relaxed text-slate-300">
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    <span className="font-medium">1925 – Tea Research Institute:</span> Formal R&D in agronomy, clonal selection & quality.
                  </li>
                  <li>
                    <span className="font-medium">1965 – Top Exporter:</span> Sri Lanka becomes world's leading tea exporter.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "1970s–1999",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Regulation & Origin Mark
          </p>
          <div className="relative rounded-xl p-5 md:p-6 overflow-hidden group transition duration-300 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.65)] backdrop-blur-sm border will-change-transform hover:-translate-y-0.5 bg-black border-white/20">
            <div className="relative space-y-4">
              <h4 className="font-semibold tracking-tight text-sm md:text-base text-slate-100 group-hover:text-white">
                Regulation & Origin Protection
              </h4>
              <div className="prose prose-xs md:prose-sm max-w-none prose-invert leading-relaxed text-slate-300">
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    <span className="font-medium">1971–76 – Nationalisation:</span> State takes over estates; 1976 Sri Lanka Tea Board formed.
                  </li>
                  <li>
                    <span className="font-medium">1980s–1990s – Lion Logo:</span> Origin mark introduced & internationally protected for 100% Pure Ceylon Tea packed locally.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2013–Present",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Scale, Digitalisation & GI
          </p>
          <div className="relative rounded-xl p-5 md:p-6 overflow-hidden group transition duration-300 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_20px_-6px_rgba(0,0,0,0.65)] backdrop-blur-sm border will-change-transform hover:-translate-y-0.5 bg-black border-white/20">
            <div className="relative space-y-4">
              <h4 className="font-semibold tracking-tight text-sm md:text-base text-slate-100 group-hover:text-white">
                Scale, Digital & GI
              </h4>
              <div className="prose prose-xs md:prose-sm max-w-none prose-invert leading-relaxed text-slate-300">
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    <span className="font-medium">2013 – Record Crop:</span> ~340M kg national production peak.
                  </li>
                  <li>
                    <span className="font-medium">2020 – E‑Auction:</span> 137‑year outcry auction transitions to real‑time electronic platform.
                  </li>
                  <li>
                    <span className="font-medium">2022–Present – GI Drive:</span> Geographic Indication protections strengthened; EU GI application advancing.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];
  
  const displayData = showAll ? data : data.slice(0, 2);
  
  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={displayData} />
      {!showAll && (
        <div className="flex justify-center mt-8 mb-8">
          <button
            onClick={() => setShowAll(true)}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium h-11 rounded-md px-8 bg-black hover:bg-gray-800 text-white shadow-md hover:shadow-lg transition-all"
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
}
