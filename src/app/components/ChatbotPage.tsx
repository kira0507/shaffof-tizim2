import { useState } from "react";
import { Send, Bot, User, AlertCircle, Lightbulb, Sparkles } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  steps?: string[];
}

export function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content: "Assalomu alaykum! Men Shaffof AI Yordamchimanman. Sizga huquqiy masalalarda va davlat xizmatlari haqida ma'lumot berishga tayyorman. Qanday yordam bera olaman?",
    },
  ]);
  const [input, setInput] = useState("");

  const suggestedQuestions = [
    {
      category: "Huquqiy masalalar",
      questions: [
        "Bu qonuniymi?",
        "Qayerga shikoyat qilishim kerak?",
        "Qanday hujjatlar kerak?",
      ],
    },
    {
      category: "Xizmatlar haqida",
      questions: [
        "Nima qilishim kerak?",
        "Pul so'rashsa nima qilaman?",
        "Navbat tizimi qanday ishlaydi?",
      ],
    },
    {
      category: "Jarayon va muddatlar",
      questions: [
        "Qancha vaqt ketadi?",
        "Onlayn murojaat qilish mumkinmi?",
        "Qaysi hujjatlarni tayyorlashim kerak?",
      ],
    },
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
    };

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: "ai",
      content: `Men sizning "${input}" savolingiz bo'yicha yordam beraman.`,
      steps: [
        "Birinchi qadam: Tegishli tashkilotga murojaat qiling",
        "Ikkinchi qadam: Kerakli hujjatlarni to'plang (pasport, ariza)",
        "Uchinchi qadam: Onlayn yoki shaxsan murojaat qiling",
        "To'rtinchi qadam: Javob kutish muddati odatda 5-10 ish kuni",
      ],
    };

    setMessages([...messages, userMessage, aiResponse]);
    setInput("");
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Suggested Questions */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 shadow-lg sticky top-8">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="w-6 h-6 text-secondary" />
                <h3 className="text-xl font-bold text-primary">Tavsiya etilgan savollar</h3>
              </div>

              <div className="space-y-6">
                {suggestedQuestions.map((category) => (
                  <div key={category.category} className="space-y-3">
                    <h4 className="font-medium text-primary text-sm">{category.category}</h4>
                    <div className="space-y-2">
                      {category.questions.map((question, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestionClick(question)}
                          className="w-full text-left px-4 py-3 bg-muted/50 hover:bg-secondary/10 border border-primary/10 hover:border-secondary/30 rounded-xl transition-all text-sm text-foreground/80 hover:text-secondary"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Disclaimer */}
              <div className="mt-6 pt-6 border-t border-primary/10">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <AlertCircle className="w-4 h-4 inline mr-1" />
                  Bu huquqiy maslahat emas, faqat yo'naltiruvchi ma'lumot.
                </p>
              </div>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="bg-gradient-to-r from-secondary to-secondary/80 rounded-3xl p-8 mb-8 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-white mb-1">Shaffof AI Yordamchi</h1>
                  <p className="text-white/90">Huquqiy savollaringizga sun'iy intellekt javob beradi</p>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="space-y-6 mb-8">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.type === "ai" && (
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl flex items-center justify-center shadow-lg">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                  )}

                  <div className={`max-w-2xl ${message.type === "user" ? "order-first" : ""}`}>
                    <div
                      className={`p-6 rounded-2xl shadow-lg ${
                        message.type === "user"
                          ? "bg-white border border-primary/10"
                          : "bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20"
                      }`}
                    >
                      <p className="text-foreground whitespace-pre-line leading-relaxed">{message.content}</p>

                      {message.steps && message.steps.length > 0 && (
                        <div className="mt-6 space-y-3">
                          <h4 className="font-bold text-primary flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-secondary" />
                            Qadam-baqadam yo'riqnoma:
                          </h4>
                          <div className="space-y-3">
                            {message.steps.map((step, index) => (
                              <div
                                key={index}
                                className="flex items-start gap-3 p-4 bg-white/80 rounded-xl border border-secondary/20"
                              >
                                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                                  <span className="text-white font-bold text-sm">{index + 1}</span>
                                </div>
                                <p className="text-sm text-foreground/80 leading-relaxed pt-1">{step}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {message.type === "user" && (
                    <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                      <User className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="sticky bottom-8">
              <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border-2 border-primary/10 p-4">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Savolingizni yozing..."
                    className="flex-1 px-5 py-4 bg-muted/50 border border-primary/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all text-base"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className="px-8 py-4 bg-gradient-to-r from-secondary to-secondary/90 text-white rounded-xl hover:shadow-xl hover:shadow-secondary/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 font-medium"
                  >
                    <Send className="w-5 h-5" />
                    <span className="hidden sm:inline">Yuborish</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
