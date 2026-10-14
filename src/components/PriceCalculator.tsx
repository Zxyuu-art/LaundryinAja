"use client";

import { useState } from "react";
import { Calculator, MessageSquare, Check, Sparkles, RefreshCw } from "lucide-react";
import { SERVICES, FRAGRANCES, BUSINESS_CONFIG } from "@/data/laundryData";

export default function PriceCalculator() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("kiloan-reguler");
  const [quantity, setQuantity] = useState<number>(5);
  const [selectedFragrance, setSelectedFragrance] = useState<string>("sakura");
  const [expressUpgrade, setExpressUpgrade] = useState<boolean>(false);

  const currentService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  // Hitung harga dasar
  let basePrice = currentService.price * quantity;
  
  // Jika memilih express tambahan
  const expressFee = expressUpgrade ? 5000 * quantity : 0;
  const totalPrice = basePrice + expressFee;

  const currentFragranceObj = FRAGRANCES.find((f) => f.id === selectedFragrance);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  // Generate pesan WhatsApp otomatis
  const generateWaLink = () => {
    const text = `Halo KlinKlin Laundry, saya ingin memesan layanan dengan rincian berikut:
• Layanan: ${currentService.name}
• Jumlah / Berat: ${quantity} ${currentService.unit}
• Pilihan Parfum: ${currentFragranceObj?.name || "Standard"}
• Prioritas: ${expressUpgrade ? "Express Tambahan" : "Standar Sesuai Paket"}
• Estimasi Total Biaya: Rp ${totalPrice.toLocaleString("id-ID")}

Mohon info ketersediaan jadwal penjemputan ke alamat saya. Terima kasih!`;

    return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="kalkulator" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Transparan & Akurat
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kalkulator Estimasi Biaya Laundry
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Ketahui estimasi biaya cucian Anda sebelum pesan. Bebas biaya tersembunyi dengan harga jujur dan transparan.
          </p>
        </div>

        {/* Calculator Body Grid */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-50 to-sky-50/50 rounded-3xl p-6 sm:p-10 border border-sky-100 shadow-xl shadow-sky-900/5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Input Controls */}
            <div className="md:col-span-7 space-y-6">
              
              {/* Step 1: Select Service */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  1. Pilih Jenis Layanan
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSelectedServiceId(s.id);
                        if (s.unit === "pasang" || s.unit === "pcs") {
                          if (quantity > 10) setQuantity(2);
                        }
                      }}
                      className={`text-left p-3.5 rounded-2xl border text-sm font-semibold transition-all ${
                        selectedServiceId === s.id
                          ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/25"
                          : "bg-white text-slate-700 border-slate-200 hover:border-sky-300"
                      }`}
                    >
                      <div className="font-bold leading-tight">{s.name}</div>
                      <div className={`text-xs mt-1 ${selectedServiceId === s.id ? "text-sky-100" : "text-slate-500"}`}>
                        Rp {s.price.toLocaleString("id-ID")} / {s.unit}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Quantity / Weight */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    2. Perkiraan Berat / Jumlah ({currentService.unit})
                  </label>
                  <span className="text-xs font-semibold text-sky-600">
                    {currentService.unit === "kg" ? "Minimal saran: 5 kg untuk gratis ongkir" : "Dihitung per satuan"}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-200">
                  <button
                    type="button"
                    onClick={handleDecrease}
                    className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-lg flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <div className="flex-1 text-center">
                    <span className="text-2xl font-black text-slate-800">{quantity}</span>
                    <span className="text-sm font-semibold text-slate-500 ml-1.5">{currentService.unit}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleIncrease}
                    className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-lg flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Step 3: Fragrance Choice */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  3. Pilihan Aroma Parfum Gratis
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {FRAGRANCES.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFragrance(f.id)}
                      className={`text-left p-3 rounded-xl border text-xs transition-all ${
                        selectedFragrance === f.id
                          ? "bg-white border-sky-500 ring-2 ring-sky-500/20 text-slate-800 font-bold shadow-xs"
                          : "bg-white/60 border-slate-200 text-slate-600 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{f.name}</span>
                        {selectedFragrance === f.id && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal mt-0.5 truncate">{f.notes}</div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Price Output Summary Card */}
            <div className="md:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-sky-100 shadow-lg flex flex-col justify-between h-full space-y-6">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Rincian Estimasi</span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                    Akurat & Terbuka
                  </span>
                </div>

                <div className="space-y-3 py-4 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Layanan</span>
                    <span className="font-semibold text-slate-800 text-right">{currentService.name}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Jumlah / Berat</span>
                    <span className="font-semibold text-slate-800">{quantity} {currentService.unit}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Aroma Parfum</span>
                    <span className="font-semibold text-sky-600">{currentFragranceObj?.name}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Estimasi Waktu</span>
                    <span className="font-semibold text-slate-800">{currentService.duration}</span>
                  </div>
                </div>

                {/* Total Box */}
                <div className="mt-4 p-4 rounded-2xl bg-sky-50 border border-sky-200/60">
                  <div className="text-xs text-sky-800 font-semibold">Total Estimasi Biaya</div>
                  <div className="text-3xl font-black text-slate-900 mt-1">
                    Rp {totalPrice.toLocaleString("id-ID")}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    *Penimbangan final akan dilakukan kurir di depan Anda
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="space-y-2 pt-2">
                <a
                  href={generateWaLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 hover:-translate-y-0.5 transition-all text-center"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Kirim Rincian ke WhatsApp</span>
                </a>

                <a
                  href="#booking"
                  className="w-full inline-flex items-center justify-center py-2.5 text-xs font-semibold text-slate-600 hover:text-sky-600 transition-colors"
                >
                  Atau isi formulir antar-jemput di bawah ↓
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
