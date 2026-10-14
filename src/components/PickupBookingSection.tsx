"use client";

import { useState } from "react";
import { Truck, Send, CheckCircle, Clock, MapPin, Phone, User, FileText } from "lucide-react";
import { BUSINESS_CONFIG, SERVICES } from "@/data/laundryData";

export default function PickupBookingSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    serviceId: "kiloan-reguler",
    pickupTime: "Pagi (08.00 - 11.00)",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedService = SERVICES.find((s) => s.id === formData.serviceId)?.name || "Laundry";

    const message = `Halo KlinKlin Laundry, saya ingin mengajukan *PENJEMPUTAN CUCIAN*:

*Data Pelanggan:*
• *Nama:* ${formData.name}
• *Nomor HP/WA:* ${formData.phone}
• *Alamat Penjemputan:* ${formData.address}

*Rincian Permintaan:*
• *Pilihan Layanan:* ${selectedService}
• *Waktu Penjemputan:* ${formData.pickupTime}
• *Catatan Khusus:* ${formData.notes || "-"}

Mohon konfirmasi kedatangan kurir. Terima kasih!`;

    const waUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Buka WhatsApp di tab baru
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-20 bg-sky-900 text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-sky-600/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-800/80 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-700">
            <Truck className="w-3.5 h-3.5 text-cyan-400" />
            Layanan Antar Jemput
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Form Pemesanan Jemput Cucian
          </h2>
          <p className="mt-3 text-base text-sky-200">
            Duduk santai di rumah, kurir kami siap menjemput cucian kotor Anda dengan timbangan digital di tempat.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto bg-white text-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Permintaan Penjemputan Terkirim!</h3>
              <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                Pesan WhatsApp Anda telah dialihkan ke admin kami. Kurir kami akan mengonfirmasi kedatangan sebelum meluncur ke alamat Anda.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors"
              >
                Kirim Permintaan Baru
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nama Lengkap */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-sky-600" />
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
                  />
                </div>

                {/* Nomor WhatsApp */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-sky-600" />
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 08123456789"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              {/* Alamat Lengkap */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-600" />
                  Alamat Lengkap & Patokan *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Contoh: Jl. Mawar No. 12 RT 04 RW 02 (Pagar hitam samping warung Madura)"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Pilihan Layanan */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Jenis Layanan Utama
                  </label>
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm bg-white"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} (Rp {s.price.toLocaleString("id-ID")}/{s.unit})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Waktu Penjemputan */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    Waktu Penjemputan Diinginkan
                  </label>
                  <select
                    value={formData.pickupTime}
                    onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm bg-white"
                  >
                    <option value="Pagi (08.00 - 11.00)">Pagi (08.00 - 11.00)</option>
                    <option value="Siang (11.00 - 14.00)">Siang (11.00 - 14.00)</option>
                    <option value="Sore (14.00 - 17.00)">Sore (14.00 - 17.00)</option>
                    <option value="Malam (17.00 - 20.00)">Malam (17.00 - 20.00)</option>
                  </select>
                </div>
              </div>

              {/* Catatan Khusus */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-sky-600" />
                  Catatan Khusus (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Misal: Mohon pisahkan baju putih / ada noda di jaket"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-base shadow-lg shadow-emerald-700/25 flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Send className="w-5 h-5" />
                <span>Kirim Permintaan Jemput Sekarang (via WhatsApp)</span>
              </button>

              <p className="text-center text-xs text-slate-500">
                🔒 Data Anda aman. Formulir ini langsung menghubungkan Anda ke WhatsApp Admin resmi tanpa perantara.
              </p>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
