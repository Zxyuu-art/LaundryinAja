"use client";

import { useState } from "react";
import { Search, CheckCircle2, Clock, AlertCircle, PackageCheck, Truck, RefreshCw } from "lucide-react";
import { SAMPLE_ORDERS, BUSINESS_CONFIG, TrackingOrder } from "@/data/laundryData";

export default function TrackingSection() {
  const [receiptInput, setReceiptInput] = useState<string>("KLN-8821");
  const [searchedOrder, setSearchedOrder] = useState<TrackingOrder | null>(SAMPLE_ORDERS["KLN-8821"]);
  const [hasSearched, setHasSearched] = useState<boolean>(true);

  const handleSearch = (codeToSearch?: string) => {
    const code = (codeToSearch || receiptInput).trim().toUpperCase();
    setReceiptInput(code);
    setHasSearched(true);

    if (SAMPLE_ORDERS[code]) {
      setSearchedOrder(SAMPLE_ORDERS[code]);
    } else {
      setSearchedOrder(null);
    }
  };

  return (
    <section id="cek-resi" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-wider mb-3">
            <PackageCheck className="w-3.5 h-3.5" />
            Pantau Cucian Real-Time
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Lacak Status & Resi Pesanan
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Ketahui tahap pengerjaan cucian Anda secara transparan dari penerimaan hingga siap diantar.
          </p>

          {/* Search Box */}
          <div className="mt-8 max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-md">
              <div className="flex-1 flex items-center px-3 gap-2">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Masukkan Nomor Resi (misal: KLN-8821)"
                  value={receiptInput}
                  onChange={(e) => setReceiptInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full py-2.5 text-sm outline-none text-slate-800 uppercase font-semibold"
                />
              </div>
              <button
                type="button"
                onClick={() => handleSearch()}
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Cek Resi</span>
              </button>
            </div>

            {/* Demo clickable buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Coba Resi Demo:</span>
              {Object.keys(SAMPLE_ORDERS).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSearch(key)}
                  className={`px-2.5 py-1 rounded-lg border font-mono font-medium transition-all ${
                    receiptInput === key
                      ? "bg-sky-100 text-sky-800 border-sky-300 font-bold"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search Result Display */}
        <div className="max-w-3xl mx-auto">
          {searchedOrder ? (
            <div className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200/80 shadow-xl space-y-8 animate-in fade-in duration-300">
              
              {/* Top Banner Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-slate-900">{searchedOrder.id}</span>
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-800">
                      {searchedOrder.status === "ready" ? "Siap Diambil" : "Dalam Pengerjaan"}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-600 mt-1">
                    Atas Nama: <strong className="text-slate-800">{searchedOrder.customerName}</strong>
                  </div>
                </div>

                <div className="sm:text-right">
                  <div className="text-xs text-slate-400 font-medium">Estimasi Siap</div>
                  <div className="text-sm font-bold text-sky-700">{searchedOrder.estimatedDate}</div>
                </div>
              </div>

              {/* Order Meta details */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 text-xs">
                <div>
                  <div className="text-slate-400">Layanan</div>
                  <div className="font-bold text-slate-800 mt-0.5">{searchedOrder.serviceName}</div>
                </div>
                <div>
                  <div className="text-slate-400">Berat / Kuantitas</div>
                  <div className="font-bold text-slate-800 mt-0.5">{searchedOrder.weightOrQty}</div>
                </div>
                <div>
                  <div className="text-slate-400">Diterima</div>
                  <div className="font-bold text-slate-800 mt-0.5">{searchedOrder.receivedDate}</div>
                </div>
                <div>
                  <div className="text-slate-400">Total Biaya</div>
                  <div className="font-bold text-emerald-600 mt-0.5 text-sm">
                    Rp {searchedOrder.totalPrice.toLocaleString("id-ID")}
                  </div>
                </div>
              </div>

              {/* Timeline Steps */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-6">
                  Tahapan Pengerjaan Cucian
                </h4>

                <div className="relative pl-6 sm:pl-8 space-y-7 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {searchedOrder.timeline.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-4">
                      {/* Timeline dot */}
                      <div
                        className={`absolute -left-6 sm:-left-8 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center -translate-x-1/2 ring-4 ring-white ${
                          step.completed
                            ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                            : "bg-slate-200 text-slate-400"
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-slate-400" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <span
                            className={`text-sm sm:text-base font-bold ${
                              step.completed ? "text-slate-800" : "text-slate-400"
                            }`}
                          >
                            {step.status}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">{step.time}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assistance Callout */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
                <span>Butuh konfirmasi atau perubahan jadwal pengantaran?</span>
                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=Halo%20Admin,%20saya%20ingin%20tanya%20status%20resi%20${searchedOrder.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-600 hover:text-sky-700 hover:underline"
                >
                  Hubungi Admin via WA →
                </a>
              </div>

            </div>
          ) : hasSearched ? (
            <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Nomor Resi Tidak Ditemukan</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Resi &quot;{receiptInput}&quot; belum terdaftar di sistem online atau mungkin salah ketik. Silakan coba salah satu resi demo di atas atau hubungi admin kami untuk pengecekan manual.
              </p>
              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=Halo%20Admin,%20tolong%20cek%20resi%20saya%20${receiptInput}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-xs shadow-md"
              >
                Tanya Admin Manual
              </a>
            </div>
          ) : null}
        </div>

      </div>
    </section>
  );
}
