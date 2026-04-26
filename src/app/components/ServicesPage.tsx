import { useState } from "react";
import { Link } from "react-router";
import { Search, Filter, Star, AlertCircle, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Service {
  id: string;
  name: string;
  category: string;
  rating: number;
  transparencyScore: number;
  riskLevel: "low" | "medium" | "high";
  reviewCount: number;
  description: string;
}

export function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSelectedSort] = useState("rating-high");
  const [selectedRisk, setSelectedRisk] = useState("all");

  const categories = [
    { value: "all", label: "Barchasi" },
    { value: "education", label: "Ta'lim" },
    { value: "health", label: "Sog'liqni saqlash" },
    { value: "government", label: "Davlat xizmatlari" },
    { value: "finance", label: "Moliya" },
    { value: "transport", label: "Transport" },
  ];

  const allServices: Service[] = [
    {
      id: "1",
      name: "Poliklinika xizmatlari",
      category: "health",
      rating: 4.5,
      transparencyScore: 87,
      riskLevel: "low",
      reviewCount: 1248,
      description: "Umumiy poliklinika va shifokor qabullari",
    },
    {
      id: "2",
      name: "Universitet / Oliy ta'lim",
      category: "education",
      rating: 4.7,
      transparencyScore: 92,
      riskLevel: "low",
      reviewCount: 3421,
      description: "Oliy ta'lim muassasalari va abituriyent qabul",
    },
    {
      id: "3",
      name: "Passport rasmiylashtrish",
      category: "government",
      rating: 4.2,
      transparencyScore: 78,
      riskLevel: "medium",
      reviewCount: 2156,
      description: "ID karta va passport olish xizmatlari",
    },
    {
      id: "4",
      name: "MVD xizmatlari",
      category: "government",
      rating: 4.0,
      transparencyScore: 75,
      riskLevel: "medium",
      reviewCount: 892,
      description: "Ichki ishlar vazirligi xizmatlari",
    },
    {
      id: "5",
      name: "Soliq to'lovlari",
      category: "finance",
      rating: 3.8,
      transparencyScore: 65,
      riskLevel: "high",
      reviewCount: 623,
      description: "Soliq idorasi to'lovlar va hisobotlar",
    },
    {
      id: "6",
      name: "Maktab ta'limi",
      category: "education",
      rating: 4.3,
      transparencyScore: 82,
      riskLevel: "low",
      reviewCount: 2567,
      description: "Umumiy ta'lim maktablari va o'quvchi qabul",
    },
    {
      id: "7",
      name: "Shifoxona xizmatlari",
      category: "health",
      rating: 4.1,
      transparencyScore: 79,
      riskLevel: "medium",
      reviewCount: 987,
      description: "Statsionar davolash va operatsiya xizmatlari",
    },
    {
      id: "8",
      name: "Jamoat transporti",
      category: "transport",
      rating: 3.5,
      transparencyScore: 58,
      riskLevel: "high",
      reviewCount: 1456,
      description: "Avtobus, metro va boshqa jamoat transporti",
    },
  ];

  const filteredServices = allServices
    .filter((service) => {
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
      const matchesRisk = selectedRisk === "all" || service.riskLevel === selectedRisk;
      return matchesSearch && matchesCategory && matchesRisk;
    })
    .sort((a, b) => {
      if (sortBy === "rating-high") return b.rating - a.rating;
      if (sortBy === "rating-low") return a.rating - b.rating;
      if (sortBy === "transparency-high") return b.transparencyScore - a.transparencyScore;
      return 0;
    });

  const getRiskBadge = (risk: string) => {
    if (risk === "low")
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
          <TrendingUp className="w-4 h-4" />
          Past xavf
        </span>
      );
    if (risk === "medium")
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-sm font-medium">
          <Minus className="w-4 h-4" />
          O'rtacha
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
        <TrendingDown className="w-4 h-4" />
        Yuqori xavf
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-secondary/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Xizmatlar katalogi</h1>
          <p className="text-xl text-foreground/70">
            {filteredServices.length} ta xizmat topildi
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Xizmat nomini yozing..."
              className="w-full pl-14 pr-4 py-4 bg-white border border-primary/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/50 shadow-lg text-lg"
            />
          </div>

          {/* Filters */}
          <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Filter className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold text-primary">Filtrlar</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Category Filter */}
              <div className="space-y-3">
                <label className="block font-medium text-primary">Kategoriya</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Filter */}
              <div className="space-y-3">
                <label className="block font-medium text-primary">Saralash</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSelectedSort(e.target.value)}
                  className="w-full px-4 py-3 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  <option value="rating-high">Yuqori baho</option>
                  <option value="rating-low">Past baho</option>
                  <option value="transparency-high">Yuqori shaffoflik</option>
                </select>
              </div>

              {/* Risk Filter */}
              <div className="space-y-3">
                <label className="block font-medium text-primary">Xavf darajasi</label>
                <select
                  value={selectedRisk}
                  onChange={(e) => setSelectedRisk(e.target.value)}
                  className="w-full px-4 py-3 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  <option value="all">Barchasi</option>
                  <option value="low">Past xavf</option>
                  <option value="medium">O'rtacha</option>
                  <option value="high">Yuqori xavf</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-20">
            <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-2">Xizmat topilmadi</h3>
            <p className="text-foreground/70">Boshqa kalit so'z bilan qidiring</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                to={`/service/${service.id}`}
                className="group bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 space-y-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors flex-1">
                    {service.name}
                  </h3>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-primary">{service.rating}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-foreground/70 line-clamp-2">{service.description}</p>

                {/* Transparency Score */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">AI Shaffoflik:</span>
                    <span className="font-bold text-secondary">{service.transparencyScore}/100</span>
                  </div>
                  <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        service.transparencyScore >= 80
                          ? "bg-gradient-to-r from-green-500 to-green-600"
                          : service.transparencyScore >= 60
                          ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
                          : "bg-gradient-to-r from-red-500 to-red-600"
                      }`}
                      style={{ width: `${service.transparencyScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2">
                  {getRiskBadge(service.riskLevel)}
                  <span className="text-sm text-muted-foreground">
                    {service.reviewCount.toLocaleString()} sharh
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
