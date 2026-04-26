import { useState } from "react";
import { Upload, Send, AlertTriangle, CheckCircle, Shield, Eye, EyeOff, MapPin } from "lucide-react";

export function ReportPage() {
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    { value: "", label: "Kategoriyani tanlang" },
    { value: "money", label: "Pul so'rash /pora" },
    { value: "delay", label: "Kechikish / kutish" },
    { value: "unfair", label: "Adolatsiz munosabat" },
    { value: "quality", label: "Xizmat sifati past" },
    { value: "other", label: "Boshqa" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (category && description.length >= 50 && location) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setCategory("");
        setDescription("");
        setLocation("");
        setIsAnonymous(false);
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-lg w-full mx-4">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-12 text-center space-y-8 shadow-2xl border border-primary/10">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-accent to-accent/80 rounded-full shadow-xl">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-primary">Muvaffaqiyatli yuborildi!</h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Sizning shikoyatingiz qabul qilindi va ko'rib chiqilmoqda.
              </p>
              <div className="inline-block px-6 py-3 bg-secondary/10 rounded-xl">
                <p className="text-sm text-secondary font-medium">
                  Murojaat ID: <span className="font-bold">#{Math.floor(Math.random() * 100000)}</span>
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Javob 3-5 ish kuni ichida beriladi
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-destructive/20 to-destructive/10 rounded-3xl shadow-lg">
            <AlertTriangle className="w-10 h-10 text-destructive" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-3">Shikoyat yuborish</h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Davlat xizmatlari bilan bog'liq muammolarni bizga xabar qiling
            </p>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="bg-white/80 backdrop-blur-sm border border-secondary/20 rounded-2xl p-6 flex flex-col items-center text-center space-y-3 shadow-lg">
            <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center">
              <Shield className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="font-bold text-primary">Xavfsiz</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Ma'lumotlaringiz shifrlangan
            </p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm border border-accent/20 rounded-2xl p-6 flex flex-col items-center text-center space-y-3 shadow-lg">
            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center">
              <EyeOff className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-bold text-primary">Anonim</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Ixtiyoriy anonim murojaat
            </p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 flex flex-col items-center text-center space-y-3 shadow-lg">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-bold text-primary">Tez javob</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              3-5 ish kuni ichida
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-primary/10 p-8 md:p-10 shadow-2xl space-y-8">
            {/* Category */}
            <div className="space-y-3">
              <label className="block font-bold text-primary text-lg">
                Muammo kategoriyasi <span className="text-destructive">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full px-5 py-4 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all text-base"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <label className="block font-bold text-primary text-lg">
                Muammoni batafsil tasvirlab bering <span className="text-destructive">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                placeholder="Nima bo'lganini aniq va batafsil yozing. Masalan: qachon, qayerda, kim tomonidan..."
                className="w-full px-5 py-4 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all resize-none text-base"
                rows={6}
              />
              <div className="flex items-center justify-between">
                <p className={`text-sm ${description.length >= 50 ? "text-accent" : "text-muted-foreground"}`}>
                  {description.length >= 50 ? "✓ Yetarli" : `Kamida 50 belgi kerak`}
                </p>
                <p className="text-sm text-muted-foreground">{description.length} belgi</p>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-3">
              <label className="block font-bold text-primary text-lg">
                Joy (tashkilot yoki manzil) <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                  placeholder="Masalan: Toshkent sh., Yunusobod tumani, 12-poliklinika"
                  className="w-full pl-12 pr-5 py-4 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all text-base"
                />
              </div>
            </div>

            {/* Evidence Upload */}
            <div className="space-y-3">
              <label className="block font-bold text-primary text-lg">
                Dalillar (ixtiyoriy)
              </label>
              <div className="border-2 border-dashed border-primary/20 rounded-2xl p-10 text-center hover:border-secondary/40 hover:bg-secondary/5 transition-all cursor-pointer group">
                <input type="file" multiple className="hidden" id="file-upload" accept="image/*,video/*,.pdf" />
                <label htmlFor="file-upload" className="cursor-pointer space-y-4 block">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-2xl group-hover:bg-secondary/10 transition-colors">
                    <Upload className="w-8 h-8 text-muted-foreground group-hover:text-secondary transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-lg text-foreground font-medium">Fayllarni yuklash</p>
                    <p className="text-sm text-muted-foreground">
                      Rasm, PDF yoki video (maksimal 10MB)
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Anonymous Toggle */}
            <div className="bg-gradient-to-br from-muted/50 to-muted/30 rounded-2xl p-6 border border-primary/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {isAnonymous ? (
                    <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center">
                      <EyeOff className="w-6 h-6 text-accent" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center">
                      <Eye className="w-6 h-6 text-secondary" />
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-primary text-lg">Anonim murojaat qilish</p>
                    <p className="text-sm text-muted-foreground">
                      Ismingiz va ma'lumotlaringiz ko'rsatilmaydi
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAnonymous(!isAnonymous)}
                  className={`relative w-16 h-8 rounded-full transition-colors shadow-inner ${
                    isAnonymous ? "bg-accent" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-7 h-7 bg-white rounded-full shadow-lg transition-transform ${
                      isAnonymous ? "translate-x-8" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-5 flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-yellow-900">Muhim eslatma</p>
                <p className="text-sm text-yellow-800 leading-relaxed">
                  Yolg'on ma'lumot berish qonunga ziddir. Faqat haqiqiy va tekshirilgan muammolarni bildiring.
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!category || description.length < 50 || !location}
              className="w-full px-8 py-5 bg-gradient-to-r from-destructive to-destructive/90 text-white rounded-2xl hover:shadow-2xl hover:shadow-destructive/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3 text-lg font-medium"
            >
              <Send className="w-6 h-6" />
              <span>Shikoyat yuborish</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
