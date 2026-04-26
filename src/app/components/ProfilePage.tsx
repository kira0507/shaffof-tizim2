import { useState } from "react";
import { Star, MessageSquare, AlertTriangle, Award, Settings, User, Calendar, TrendingUp } from "lucide-react";

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"reviews" | "reports" | "settings">("reviews");

  const userProfile = {
    name: "Aziza Karimova",
    joinDate: "2025-01-15",
    reputation: 87,
    totalReviews: 12,
    totalReports: 5,
    helpfulVotes: 156,
  };

  const myReviews = [
    {
      id: "1",
      service: "Poliklinika xizmatlari",
      rating: 5,
      date: "2026-04-20",
      content: "Juda yaxshi xizmat. Shifokorlar professional va mehribon.",
      helpful: 45,
    },
    {
      id: "2",
      service: "Passport rasmiylashtrish",
      rating: 4,
      date: "2026-04-10",
      content: "Xizmat yaxshi, lekin navbat uzoq bo'ladi.",
      helpful: 32,
    },
    {
      id: "3",
      service: "Universitet qabul",
      rating: 5,
      date: "2026-03-28",
      content: "Onlayn tizim juda qulay ishladi.",
      helpful: 28,
    },
  ];

  const myReports = [
    {
      id: "1",
      service: "Soliq to'lovlari",
      category: "Kechikish",
      date: "2026-04-18",
      status: "Ko'rib chiqilmoqda",
      statusColor: "yellow",
    },
    {
      id: "2",
      service: "Jamoat transporti",
      category: "Xizmat sifati",
      date: "2026-04-05",
      status: "Hal qilindi",
      statusColor: "green",
    },
    {
      id: "3",
      service: "Tibbiy xizmatlar",
      category: "Kutish vaqti",
      date: "2026-03-22",
      status: "Hal qilindi",
      statusColor: "green",
    },
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              rating >= star ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-secondary/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-10 mb-10 shadow-2xl">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center border-4 border-white/30">
                <User className="w-12 h-12 text-white" />
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl font-bold text-white">{userProfile.name}</h1>
                <div className="flex items-center gap-4 text-white/90">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Qo'shilgan: {userProfile.joinDate}
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
                    <p className="text-white/80 text-sm">Sharhlar</p>
                    <p className="text-2xl font-bold text-white">{userProfile.totalReviews}</p>
                  </div>
                  <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
                    <p className="text-white/80 text-sm">Shikoyatlar</p>
                    <p className="text-2xl font-bold text-white">{userProfile.totalReports}</p>
                  </div>
                  <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30">
                    <p className="text-white/80 text-sm">Foydali ovozlar</p>
                    <p className="text-2xl font-bold text-white">{userProfile.helpfulVotes}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reputation Score */}
            <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 text-center border border-white/30">
              <Award className="w-12 h-12 text-yellow-300 mx-auto mb-3" />
              <p className="text-white/80 text-sm mb-2">Obro' reytingi</p>
              <p className="text-5xl font-bold text-white mb-2">{userProfile.reputation}</p>
              <div className="w-32 h-2 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-full"
                  style={{ width: `${userProfile.reputation}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-2 mb-8 shadow-lg">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("reviews")}
              className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                activeTab === "reviews"
                  ? "bg-primary text-white shadow-lg"
                  : "text-foreground/70 hover:bg-muted"
              }`}
            >
              <Star className="w-5 h-5" />
              Mening sharhlarim
            </button>
            <button
              onClick={() => setActiveTab("reports")}
              className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                activeTab === "reports"
                  ? "bg-primary text-white shadow-lg"
                  : "text-foreground/70 hover:bg-muted"
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
              Mening shikoyatlarim
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                activeTab === "settings"
                  ? "bg-primary text-white shadow-lg"
                  : "text-foreground/70 hover:bg-muted"
              }`}
            >
              <Settings className="w-5 h-5" />
              Sozlamalar
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            {myReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">{review.service}</h3>
                    <div className="flex items-center gap-4">
                      {renderStars(review.rating)}
                      <span className="text-sm text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {review.date}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Foydali</p>
                    <p className="text-2xl font-bold text-secondary">{review.helpful}</p>
                  </div>
                </div>
                <p className="text-foreground/80 leading-relaxed">{review.content}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-6">
            {myReports.map((report) => (
              <div
                key={report.id}
                className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-primary">{report.service}</h3>
                      <span
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                          report.statusColor === "green"
                            ? "bg-green-100 text-green-700"
                            : report.statusColor === "yellow"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {report.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        {report.category}
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {report.date}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                <Settings className="w-7 h-7" />
                Profil sozlamalari
              </h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="block font-medium text-primary">Ism</label>
                  <input
                    type="text"
                    defaultValue={userProfile.name}
                    className="w-full px-5 py-3 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  />
                </div>
                <div className="space-y-3">
                  <label className="block font-medium text-primary">Email</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="w-full px-5 py-3 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  />
                </div>
                <div className="space-y-3">
                  <label className="block font-medium text-primary">Telefon</label>
                  <input
                    type="tel"
                    placeholder="+998 90 123 45 67"
                    className="w-full px-5 py-3 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  />
                </div>
                <div className="pt-4">
                  <button className="px-8 py-3 bg-gradient-to-r from-secondary to-secondary/90 text-white rounded-xl hover:shadow-xl hover:shadow-secondary/30 transition-all">
                    Saqlash
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-6">Maxfiylik sozlamalari</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                  <div>
                    <p className="font-medium text-primary">Email bildirishnomalar</p>
                    <p className="text-sm text-muted-foreground">Yangi javoblar haqida xabar olish</p>
                  </div>
                  <button className="relative w-14 h-7 rounded-full bg-secondary">
                    <div className="absolute top-0.5 right-0.5 w-6 h-6 bg-white rounded-full shadow-lg"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                  <div>
                    <p className="font-medium text-primary">Anonim rejim</p>
                    <p className="text-sm text-muted-foreground">Ismingizni yashirish</p>
                  </div>
                  <button className="relative w-14 h-7 rounded-full bg-gray-300">
                    <div className="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-lg"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
