import { Link } from "react-router";
import { Star, MessageSquare, AlertTriangle, ArrowRight, Shield, Search, FileText, Gauge, Lock, Brain } from "lucide-react";

export function LandingPage() {
  const steps = [
    {
      number: "01",
      title: "Xizmatni qidiring",
      description: "O'zingizga kerakli davlat xizmatini toping",
      icon: Search,
    },
    {
      number: "02",
      title: "Baho va sharhlarni o'qing",
      description: "Boshqa fuqarolar tajribasidan foydalaning",
      icon: Star,
    },
    {
      number: "03",
      title: "Muammo bildiring yoki AI dan so'rang",
      description: "Muammo bo'lsa xabar bering yoki maslahat oling",
      icon: MessageSquare,
    },
  ];

  const featuredServices = [
    {
      id: "1",
      name: "Poliklinika xizmatlari",
      category: "Sog'liqni saqlash",
      rating: 4.5,
      reviews: 1248,
      transparencyScore: 87,
    },
    {
      id: "2",
      name: "Universitet / Oliy ta'lim",
      category: "Ta'lim",
      rating: 4.7,
      reviews: 3421,
      transparencyScore: 92,
    },
    {
      id: "3",
      name: "Passport rasmiylashtrish",
      category: "Davlat xizmatlari",
      rating: 4.2,
      reviews: 2156,
      transparencyScore: 78,
    },
    {
      id: "4",
      name: "MVD xizmatlari",
      category: "Ichki ishlar",
      rating: 4.0,
      reviews: 892,
      transparencyScore: 75,
    },
  ];

  const trustFeatures = [
    {
      icon: Lock,
      title: "Anonim va xavfsiz tizim",
      description: "Ma'lumotlaringiz shifrlangan va maxfiy saqlanadi",
    },
    {
      icon: Brain,
      title: "Shaffoflik uchun AI tahlil",
      description: "Sun'iy intellekt xizmatlar sifatini tahlil qiladi",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-secondary/5">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full border border-secondary/30 shadow-lg">
              <Shield className="w-5 h-5 text-secondary" />
              <span className="text-sm font-medium text-secondary">Davlat shaffofligi platformasi</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight">
              Shaffof Xizmat
            </h1>

            <p className="text-2xl md:text-3xl text-foreground/70 leading-relaxed max-w-3xl mx-auto">
              Davlat xizmatlarini bahola, muammolarni bildir, huquqingni bil.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                to="/services"
                className="group px-8 py-4 bg-gradient-to-r from-primary to-primary/90 text-white rounded-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 flex items-center gap-2 text-lg"
              >
                <span>Xizmatlarni ko'rish</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/report"
                className="px-8 py-4 bg-white/90 backdrop-blur-sm border-2 border-destructive/30 text-destructive rounded-xl hover:bg-destructive hover:text-white hover:border-destructive hover:shadow-xl transition-all duration-300 text-lg"
              >
                Shikoyat yuborish
              </Link>
              <Link
                to="/ai-assistant"
                className="px-8 py-4 bg-white/90 backdrop-blur-sm border-2 border-secondary/30 text-secondary rounded-xl hover:bg-secondary hover:text-white hover:border-secondary hover:shadow-xl transition-all duration-300 text-lg"
              >
                AI yordamchidan so'rash
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Qanday ishlaydi?</h2>
            <p className="text-xl text-foreground/70">3 ta oddiy qadam</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-secondary/50 to-transparent"></div>
                )}
                <div className="bg-gradient-to-br from-white to-secondary/5 border border-primary/10 rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl flex items-center justify-center shadow-lg">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-6xl font-bold text-secondary/20">{step.number}</span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-primary">{step.title}</h3>
                    <p className="text-foreground/70 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Mashhur xizmatlar</h2>
            <p className="text-xl text-foreground/70">Eng ko'p baholangan davlat xizmatlari</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                to={`/service/${service.id}`}
                className="group bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 space-y-4"
              >
                <div className="flex items-start justify-between">
                  <span className="px-3 py-1 bg-muted rounded-lg text-xs font-medium text-muted-foreground">
                    {service.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-primary">{service.rating}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors">
                  {service.name}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Shaffoflik:</span>
                    <span className="font-bold text-secondary">{service.transparencyScore}/100</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-secondary to-accent rounded-full transition-all duration-500"
                      style={{ width: `${service.transparencyScore}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-muted-foreground">{service.reviews.toLocaleString()} ta sharh</p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">
                  <span>Batafsil</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-primary/20 text-primary rounded-xl hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Barcha xizmatlarni ko'rish</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {trustFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10 rounded-2xl p-8 space-y-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary">{feature.title}</h3>
                <p className="text-foreground/70 leading-relaxed text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30 rounded-3xl"></div>
            <div className="relative text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Shaffof jamiyat qurish uchun birgalikda harakat qilaylik
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Har bir baholash va shikoyat davlat xizmatlarini yaxshilashga yordam beradi
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-xl hover:bg-white/90 transition-all duration-300 shadow-2xl hover:shadow-white/30 text-lg"
                >
                  <span>Boshlash</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/analytics"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/50 text-white rounded-xl hover:bg-white/30 transition-all duration-300 text-lg"
                >
                  <Gauge className="w-5 h-5" />
                  <span>Statistikani ko'rish</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
