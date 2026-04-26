import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, AlertCircle, MapPin, Star, Activity, Eye } from "lucide-react";

export function DashboardPage() {
  const stats = [
    {
      title: "Jami shikoyatlar",
      value: "2,847",
      change: "+12.5%",
      changeType: "increase",
      icon: AlertCircle,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Hal qilingan",
      value: "2,683",
      percentage: 94,
      icon: TrendingUp,
      color: "from-green-500 to-green-600",
    },
    {
      title: "O'rtacha baho",
      value: "4.3",
      outOf: "/5.0",
      icon: Star,
      color: "from-yellow-500 to-yellow-600",
    },
    {
      title: "Aktiv foydalanuvchilar",
      value: "12,458",
      change: "+8.3%",
      changeType: "increase",
      icon: Activity,
      color: "from-purple-500 to-purple-600",
    },
  ];

  const complaintsByRegion = [
    { region: "Toshkent sh.", count: 847, color: "#ef4444" },
    { region: "Samarqand", count: 523, color: "#f97316" },
    { region: "Farg'ona", count: 412, color: "#eab308" },
    { region: "Buxoro", count: 298, color: "#84cc16" },
    { region: "Namangan", count: 267, color: "#22c55e" },
    { region: "Andijon", count: 189, color: "#10b981" },
    { region: "Qashqadaryo", count: 156, color: "#14b8a6" },
    { region: "Surxondaryo", count: 155, color: "#06b6d4" },
  ];

  const mostReportedServices = [
    { name: "Soliq to'lovlari", reports: 623, risk: "high" },
    { name: "Passport xizmati", reports: 487, risk: "medium" },
    { name: "Tibbiy xizmatlar", reports: 445, risk: "medium" },
    { name: "Jamoat transporti", reports: 398, risk: "high" },
    { name: "Ta'lim muassasalari", reports: 312, risk: "low" },
  ];

  const ratingsByCategory = [
    { category: "Ta'lim", avgRating: 4.5 },
    { category: "Sog'liqni saqlash", avgRating: 4.3 },
    { category: "Davlat xizmatlari", avgRating: 4.1 },
    { category: "Transport", avgRating: 3.5 },
    { category: "Moliya", avgRating: 3.8 },
  ];

  const riskDistribution = [
    { name: "Past xavf", value: 45, color: "#22c55e" },
    { name: "O'rtacha", value: 35, color: "#eab308" },
    { name: "Yuqori xavf", value: 20, color: "#ef4444" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-secondary/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Eye className="w-10 h-10 text-secondary" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-primary">Shaffoflik Statistikasi</h1>
              <p className="text-xl text-foreground/70">Ommaviy tahliliy dashboard</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                {stat.change && (
                  <div className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                    stat.changeType === "increase"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {stat.change}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-4xl font-bold text-primary">{stat.value}</p>
                  {stat.outOf && <p className="text-xl text-muted-foreground">{stat.outOf}</p>}
                </div>
                {stat.percentage && (
                  <div className="mt-3">
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full"
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Main Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Regional Heatmap */}
          <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-3xl p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <MapPin className="w-7 h-7 text-secondary" />
              <div>
                <h3 className="text-2xl font-bold text-primary">Viloyatlar bo'yicha shikoyatlar</h3>
                <p className="text-sm text-muted-foreground">Regional taqsimot</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={complaintsByRegion} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis type="category" dataKey="region" stroke="#6b7280" width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    padding: "12px",
                  }}
                />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {complaintsByRegion.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Risk Distribution */}
          <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-3xl p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <AlertCircle className="w-7 h-7 text-destructive" />
              <div>
                <h3 className="text-2xl font-bold text-primary">AI Xavf Tahlili</h3>
                <p className="text-sm text-muted-foreground">Xizmatlar bo'yicha xavf darajasi</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Reported Services */}
        <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-3xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-7 h-7 text-primary" />
            <div>
              <h3 className="text-2xl font-bold text-primary">Eng ko'p shikoyat qilingan xizmatlar</h3>
              <p className="text-sm text-muted-foreground">So'nggi 30 kun</p>
            </div>
          </div>

          <div className="space-y-4">
            {mostReportedServices.map((service, index) => (
              <div
                key={service.name}
                className="flex items-center justify-between p-5 bg-gradient-to-r from-muted/50 to-muted/30 rounded-2xl hover:from-muted/70 hover:to-muted/50 transition-colors"
              >
                <div className="flex items-center gap-5 flex-1">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="font-bold text-primary text-lg">#{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-primary text-lg">{service.name}</p>
                    <p className="text-sm text-muted-foreground">{service.reports} ta shikoyat</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-40 h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        service.risk === "high"
                          ? "bg-gradient-to-r from-red-500 to-red-600"
                          : service.risk === "medium"
                          ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
                          : "bg-gradient-to-r from-green-500 to-green-600"
                      }`}
                      style={{ width: `${(service.reports / 623) * 100}%` }}
                    ></div>
                  </div>
                  <span
                    className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium ${
                      service.risk === "high"
                        ? "bg-red-100 text-red-700"
                        : service.risk === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {service.risk === "high" ? "Yuqori" : service.risk === "medium" ? "O'rtacha" : "Past"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Average Ratings by Category */}
        <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-3xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <Star className="w-7 h-7 text-yellow-500" />
            <div>
              <h3 className="text-2xl font-bold text-primary">Kategoriyalar bo'yicha o'rtacha baho</h3>
              <p className="text-sm text-muted-foreground">Xizmat sifati ko'rsatkichlari</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ratingsByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" />
              <YAxis domain={[0, 5]} stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  padding: "12px",
                }}
              />
              <Bar dataKey="avgRating" fill="#4DA3FF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-br from-secondary/10 to-accent/10 backdrop-blur-sm border border-secondary/20 rounded-3xl p-10">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-primary">Shaffoflik missiyamiz</h3>
              <p className="text-foreground/70 leading-relaxed text-lg">
                Ushbu statistika davlat xizmatlarining haqiqiy holatini ko'rsatadi. Har bir baholash va shikoyat
                xizmatlar sifatini oshirishga yordam beradi. Biz sun'iy intellekt yordamida ma'lumotlarni tahlil
                qilamiz va muammoli sohalarni aniqlashga yordam beramiz.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
