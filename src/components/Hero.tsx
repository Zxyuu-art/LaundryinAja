import { Sparkles, Truck, ShieldCheck, Clock, CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "@/data/laundryData";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-24 bg-gradient-to-b from-sky-50/70 via-white to-white">
      {/* Background glowing blur decorative circles */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-sky-200/40 via-cyan-100/40 to-indigo-100/30 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Headline & CTA */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Pill Banner */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-sky-600 animate-pulse" />
              <span>{BUSINESS_CONFIG.freeDeliveryMinKm}</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Cucian Bersih Higienis,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
                Wangi Mewah
              </span>{" "}
              & Rapi Tanpa Repot
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Nikmati kenyamanan pakaian bersih seperti baru setiap hari. Kami mencuci dengan standar{" "}
              <strong className="text-slate-800 font-semibold">1 Mesin 1 Pelanggan</strong>, deterjen anti-bakteri, setrika uap halus, dan layanan jemput-antar langsung ke depan pintu Anda.
            </p>

            {/* Quick Feature Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
              <div className="flex items-center gap-2 text-slate-700 text-sm font-medium bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>1 Mesin 1 Pelanggan</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 text-sm font-medium bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <Clock className="w-4 h-4 text-sky-600" />
                <span>Tersedia Kilat 6 Jam</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 text-sm font-medium bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 shadow-xs">
                <Truck className="w-4 h-4 text-indigo-600" />
                <span>Jemput Antar Praktis</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700 text-white font-bold text-base shadow-lg shadow-sky-600/25 hover:shadow-sky-600/40 hover:-translate-y-0.5 transition-all"
              >
                <span>Pesan Penjemputan</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#kalkulator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base border border-slate-200 shadow-xs hover:border-slate-300 transition-all"
              >
                <span>Hitung Biaya Cucian</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=Halo%20KlinKlin%20Laundry,%20saya%20ingin%20tanya%20info%20paket`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 text-sm font-semibold p-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat Admin</span>
              </a>
            </div>

            {/* Social Proof */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3">
              <div className="flex -space-x-2 overflow-hidden">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Customer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="Customer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
                  alt="Customer"
                />
                <div className="w-9 h-9 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white">
                  +15k
                </div>
              </div>
              <div className="text-left text-xs sm:text-sm text-slate-600">
                <div className="flex items-center gap-1 font-bold text-amber-500">
                  {"★".repeat(5)}
                  <span className="text-slate-800 ml-1">4.9 / 5.0</span>
                </div>
                <span>Dipercaya 15.000+ pelanggan setia</span>
              </div>
            </div>

          </div>

          {/* Right Column - Interactive Preview Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Card Container */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-2xl shadow-sky-950/10 border border-sky-100 relative overflow-hidden">
                <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Status Pesanan Langsung</span>
                    <h3 className="text-lg font-bold text-slate-800 mt-0.5">Resi: #KLN-8821</h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    Sedang Diproses
                  </span>
                </div>

                {/* Progress Steps Simulation */}
                <div className="space-y-4 py-5">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Cucian Diterima & Ditimbang</div>
                      <div className="text-xs text-slate-500">Timbangan Digital: 6.5 Kg (Akurat)</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Cuci Higienis 1 Mesin 1 Orang</div>
                      <div className="text-xs text-slate-500">Deterjen anti-kuman & pelembut premium</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-sky-500/30">
                      <Clock className="w-4 h-4 animate-spin" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-sky-700">Setrika Uap & Pengecekan Kualitas</div>
                      <div className="text-xs text-slate-500">Aroma Parfum: Japanese Sakura Blossom</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 opacity-50">
                    <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-600">Siap Diantar Kurir ke Rumah</div>
                      <div className="text-xs text-slate-400">Estimasi tiba hari ini pk 17.00</div>
                    </div>
                  </div>
                </div>

                {/* Card Action footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-400">Total Tagihan</div>
                    <div className="text-lg font-extrabold text-slate-800">Rp 52.000</div>
                  </div>
                  <a
                    href="#cek-resi"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold transition-colors"
                  >
                    Coba Lacak Resi
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>

              {/* Decorative Floating Badges */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white py-2.5 px-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                  ✓
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">100% Bebas Campur</div>
                  <div className="text-[11px] text-slate-500">Higienis & pakaian aman</div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white py-2 px-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2">
                <span className="text-base">🚀</span>
                <span className="text-xs font-bold text-slate-700">Antar Jemput Cepat</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
