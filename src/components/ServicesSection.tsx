"use client";

import { useState } from "react";
import { Check, Clock, Sparkles, ArrowRight } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/laundryData";

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredServices = activeTab === "all"
    ? SERVICES
    : SERVICES.filter((item) => item.category === activeTab);

  return (
    <section id="layanan" className="py-20 bg-slate-50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Layanan Terbaik Kami
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pilihan Layanan Laundry Berkualitas
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Dari pakaian harian, setrika uap, gaun pesta berharga, hingga cuci sepatu dan bed cover tebal, kami rawat dengan teliti.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {[
              { id: "all", label: "Semua Layanan" },
              { id: "kiloan", label: "Laundry Kiloan" },
              { id: "satuan", label: "Satuan & Bed Cover" },
              { id: "special", label: "Sepatu & Perawatan Khusus" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-sky-600 text-white shadow-md shadow-sky-600/25"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-3xl p-7 border transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 relative ${
                service.popular
                  ? "border-sky-400 ring-2 ring-sky-500/20 shadow-lg"
                  : "border-slate-200/80 shadow-xs"
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                  Paling Favorit ⭐
                </div>
              )}

              <div>
                {/* Header card */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-slate-100 text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    {service.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">{service.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">{service.description}</p>

                {/* Price Display */}
                <div className="mb-6 p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
                  <div className="text-xs text-sky-800 font-medium">Mulai dari</div>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      Rp {service.price.toLocaleString("id-ID")}
                    </span>
                    <span className="text-sm font-semibold text-slate-500">/{service.unit}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Button */}
              <a
                href="#booking"
                className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  service.popular
                    ? "bg-sky-600 hover:bg-sky-700 text-white shadow-md shadow-sky-600/30"
                    : "bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700"
                }`}
              >
                <span>Pesan Layanan Ini</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
