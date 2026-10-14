import { ShieldCheck, Sparkles, Scale, HeartHandshake, Wind, Droplets } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: "1 Mesin 1 Pelanggan",
      desc: "Pakaian Anda tidak pernah dicampur dengan cucian orang lain. Higienis terjamin, tidak tertukar, dan warna aman.",
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      icon: Droplets,
      title: "Deterjen Ramah Serat",
      desc: "Menggunakan sabun cair khusus berformula anti-bakterial tinggi yang merawat serat pakaian agar tidak cepat kusam dan rusak.",
      color: "bg-cyan-50 text-cyan-600 border-cyan-100",
    },
    {
      icon: Wind,
      title: "Setrika Uap Bertekanan",
      desc: "Pakaian disetrika dengan uap boiler industri. Sangat licin merata, bebas garis lipatan patah, dan aman untuk sablon atau payet.",
      color: "bg-sky-50 text-sky-600 border-sky-100",
    },
    {
      icon: Sparkles,
      title: "Parfum Tahan 14 Hari",
      desc: "Ekstrak parfum microcapsule kualitas grade A yang aromanya meresap ke dalam serat dan awet hingga berminggu-minggu di lemari.",
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      icon: Scale,
      title: "Timbangan Digital Transparan",
      desc: "Kurir membawa timbangan gantung digital saat penjemputan. Anda dapat melihat langsung angka berat tanpa kecurangan gram.",
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      icon: HeartHandshake,
      title: "Garansi Cuci Ulang",
      desc: "Kurang bersih atau aroma kurang wangi? Laporkan dalam 1x24 jam, kami cuci ulang secara cuma-cuma tanpa banyak tanya.",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
  ];

  return (
    <section id="keunggulan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Mengapa Memilih Kami
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Standar Kebersihan & Kualitas Tanpa Kompromi
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Kami mendedikasikan peralatan terbaik dan proses terstandarisasi demi memberikan kepuasan maksimal pada setiap helai pakaian Anda.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl border border-slate-100 bg-white hover:border-sky-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border ${item.color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
