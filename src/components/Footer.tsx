"use client";

import { Shirt, MapPin, Phone, Mail, Clock, MessageSquare, ArrowUp } from "lucide-react";
import { BUSINESS_CONFIG } from "@/data/laundryData";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-sky-500/30">
                <Shirt className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                KlinKlin<span className="text-sky-400">Care</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Jasa laundry modern kiloan dan satuan terpercaya dengan standar higienis 1 mesin 1 pelanggan, deterjen anti-bakteri, serta layanan jemput-antar praktis.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Admin</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Menu Cepat</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#layanan" className="hover:text-sky-400 transition-colors">
                  Daftar Layanan
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-sky-400 transition-colors">
                  Kalkulator Biaya
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-sky-400 transition-colors">
                  Order Antar-Jemput
                </a>
              </li>
              <li>
                <a href="#cek-resi" className="hover:text-sky-400 transition-colors">
                  Lacak Resi Online
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-sky-400 transition-colors">
                  Keunggulan Kami
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-sky-400 transition-colors">
                  Tanya Jawab (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Layanan Populer */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Layanan Utama</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Cuci Komplit Reguler (Rp 8.000/kg)</li>
              <li>Cuci Express 24 Jam (Rp 13.000/kg)</li>
              <li>Cuci Kilat Super 6 Jam (Rp 18.000/kg)</li>
              <li>Cuci Jas & Blazer Satuan</li>
              <li>Deep Clean Sepatu & Sneakers</li>
              <li>Pencucian Bed Cover Jumbo & King</li>
            </ul>
          </div>

          {/* Outlet Contact Info */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Kontak & Lokasi</h4>
            
            <div className="flex items-start gap-3 text-xs text-slate-400 leading-relaxed">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{BUSINESS_CONFIG.address}</span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{BUSINESS_CONFIG.phone}</span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{BUSINESS_CONFIG.email}</span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <Clock className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{BUSINESS_CONFIG.operationalHours}</span>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 {BUSINESS_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-slate-400 transition-colors flex items-center gap-1">
              <span>Ke Atas</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
