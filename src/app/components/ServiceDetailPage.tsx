import { useState } from "react";
import { Link, useParams } from "react-router";
import { Star, TrendingUp, AlertTriangle, MessageSquare, ThumbsUp, Clock, User, ArrowLeft, LineChart, FileWarning } from "lucide-react";
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function ServiceDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<"reviews" | "insights" | "actions">("reviews");
  const [reviewFilter, setReviewFilter] = useState("latest");

  const service = {
    id: id || "1",
    name: "Poliklinika xizmatlari",
    category: "Sog'liqni saqlash",
    rating: 4.5,
    transparencyScore: 87,
    riskLevel: "low",
    reviewCount: 1248,
    description: "Umumiy poliklinika va shifokor qabullari. Bemorlarni qabul qilish, tahlillar va dori-darmonlar berish xizmatlari.",
  };

  const reviews = [
    {
      id: "1",
      author: "Aziza K.",
      date: "2026-04-20",
      rating: 5,
      content: "Juda yaxshi xizmat. Shifokorlar professional va mehribon. Navbat tizimi yaxshi ishlaydi.",
      helpful: 45,
      verified: true,
    },
    {
      id: "2",
      author: "Jahongir T.",
      date: "2026-04-18",
      rating: 4,
      content: "Xizmat yaxshi, lekin ba'zida navbat uzoq bo'ladi. Umumiy holatda mamnunman.",
      helpful: 32,
      verified: true,
    },
    {
      id: "3",
      author: "Malika S.",
      date: "2026-04-15",
      rating: 2,
      content: "Juda uzoq kutishga to'g'ri keldi. 3 soat navbatda turdim. Xizmat sifati yaxshi, lekin vaqt muammosi bor.",
      helpful: 28,
      verified: false,
    },
    {
      id: "4",
      author: "Bobur N.",
      date: "2026-04-12",
      rating: 5,
      content: "Onlayn ro'yxatga olish juda qulay. Shifokor malakali va diqqat bilan tekshirdi.",
      helpful: 51,
      verified: true,
    },
  ];

  const trendData = [
    { month: "Noy", rating: 4.2 },
    { month: "Dek", rating: 4.3 },
    { month: "Yan", rating: 4.4 },
    { month: "Fev", rating: 4.3 },
    { month: "Mar", rating: 4.5 },
    { month: "Apr", rating: 4.5 },
  ];

  const insights = {
    mostCommon: "Ko'pchilik foydalanuvchilar kutish vaqti haqida shikoyat qiladi",
    positive: "Shifokorlarning professional darajasi yuqori baholanadi",
    trend: "So'nggi 3 oyda xizmat sifati yaxshilanmoqda",
    aiSummary:
      "Umumiy baho yuqori bo'lsa-da, navbat tizimini optimallashtirish kerak. Shifokorlar malakasi va munosabati yuqori darajada baholanadi. Tahlillar tez tayyor bo'ladi va natijalar aniq.",
  };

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
        {/* Back Button */}
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Xizmatlarga qaytish</span>
        </Link>

        {/* Service Header */}
        <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-3xl p-8 md:p-12 shadow-2xl mb-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Left: Service Info */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <span className="px-4 py-2 bg-secondary/10 text-secondary rounded-lg text-sm font-medium">
                  {service.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-primary">{service.name}</h1>
              <p className="text-xl text-foreground/70 leading-relaxed">{service.description}</p>
            </div>

            {/* Right: Scores */}
            <div className="space-y-6">
              {/* Rating */}
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 text-center space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <Star className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                  <span className="text-5xl font-bold text-primary">{service.rating}</span>
                </div>
                <p className="text-muted-foreground">{service.reviewCount.toLocaleString()} ta sharh</p>
              </div>

              {/* Transparency Score */}
              <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-primary">AI Shaffoflik</span>
                  <span className="text-3xl font-bold text-secondary">{service.transparencyScore}/100</span>
                </div>
                <div className="w-full h-3 bg-white rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-secondary to-accent rounded-full"
                    style={{ width: `${service.transparencyScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Risk Level */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 text-center space-y-3">
                <TrendingUp className="w-8 h-8 text-green-600 mx-auto" />
                <p className="font-bold text-green-700">Past xavf darajasi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-2 mb-8 shadow-lg">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("reviews")}
              className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === "reviews"
                  ? "bg-primary text-white shadow-lg"
                  : "text-foreground/70 hover:bg-muted"
              }`}
            >
              Sharhlar
            </button>
            <button
              onClick={() => setActiveTab("insights")}
              className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === "insights"
                  ? "bg-primary text-white shadow-lg"
                  : "text-foreground/70 hover:bg-muted"
              }`}
            >
              AI Tahlil
            </button>
            <button
              onClick={() => setActiveTab("actions")}
              className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === "actions"
                  ? "bg-primary text-white shadow-lg"
                  : "text-foreground/70 hover:bg-muted"
              }`}
            >
              Harakatlar
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            {/* Filter */}
            <div className="flex items-center justify-between bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-4 shadow-lg">
              <span className="font-medium text-primary">Filtr:</span>
              <select
                value={reviewFilter}
                onChange={(e) => setReviewFilter(e.target.value)}
                className="px-4 py-2 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50"
              >
                <option value="latest">Eng yangi</option>
                <option value="helpful">Eng foydali</option>
                <option value="negative">Salbiy</option>
              </select>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-primary">{review.author}</span>
                          {review.verified && (
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">
                              Tasdiqlangan
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {review.date}
                          </span>
                          {renderStars(review.rating)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-foreground/80 leading-relaxed mb-4">{review.content}</p>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                    <span>Foydali ({review.helpful})</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "insights" && (
          <div className="space-y-6">
            {/* AI Summary */}
            <div className="bg-gradient-to-br from-secondary/10 to-accent/10 backdrop-blur-sm border border-secondary/20 rounded-2xl p-8 shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">AI Xulosa</h3>
                  <p className="text-foreground/70 leading-relaxed">{insights.aiSummary}</p>
                </div>
              </div>
            </div>

            {/* Key Insights */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 shadow-lg">
                <FileWarning className="w-8 h-8 text-yellow-600 mb-3" />
                <h4 className="font-bold text-primary mb-2">Asosiy muammo</h4>
                <p className="text-sm text-foreground/70">{insights.mostCommon}</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 shadow-lg">
                <ThumbsUp className="w-8 h-8 text-green-600 mb-3" />
                <h4 className="font-bold text-primary mb-2">Ijobiy tomoni</h4>
                <p className="text-sm text-foreground/70">{insights.positive}</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 shadow-lg">
                <TrendingUp className="w-8 h-8 text-secondary mb-3" />
                <h4 className="font-bold text-primary mb-2">Tendensiya</h4>
                <p className="text-sm text-foreground/70">{insights.trend}</p>
              </div>
            </div>

            {/* Trend Chart */}
            <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <LineChart className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-primary">Baho tendensiyasi</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsLineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis domain={[3.5, 5]} stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      padding: "12px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="rating"
                    stroke="#4DA3FF"
                    strokeWidth={3}
                    dot={{ fill: "#4DA3FF", r: 6 }}
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === "actions" && (
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              to="/report"
              className="group bg-gradient-to-br from-destructive/10 to-destructive/5 border border-destructive/20 rounded-2xl p-8 hover:shadow-2xl hover:shadow-destructive/20 transition-all duration-300 hover:-translate-y-2"
            >
              <AlertTriangle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-2xl font-bold text-primary mb-3">Muammo bildirish</h3>
              <p className="text-foreground/70 leading-relaxed mb-6">
                Agar xizmat bilan bog'liq muammo yuzaga kelsa, bizga xabar bering.
              </p>
              <div className="flex items-center gap-2 text-destructive font-medium group-hover:gap-3 transition-all">
                <span>Shikoyat yuborish</span>
                <FileWarning className="w-5 h-5" />
              </div>
            </Link>

            <Link
              to="/ai-assistant"
              className="group bg-gradient-to-br from-secondary/10 to-accent/10 border border-secondary/20 rounded-2xl p-8 hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-300 hover:-translate-y-2"
            >
              <MessageSquare className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-2xl font-bold text-primary mb-3">AI dan so'rash</h3>
              <p className="text-foreground/70 leading-relaxed mb-6">
                Bu xizmat haqida savollaringiz bo'lsa, AI yordamchidan so'rang.
              </p>
              <div className="flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">
                <span>AI bilan suhbat</span>
                <MessageSquare className="w-5 h-5" />
              </div>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
