import { createBrowserRouter } from "react-router";
import { LandingPage } from "./components/LandingPage";
import { ChatbotPage } from "./components/ChatbotPage";
import { ServicesPage } from "./components/ServicesPage";
import { ServiceDetailPage } from "./components/ServiceDetailPage";
import { ReportPage } from "./components/ReportPage";
import { DashboardPage } from "./components/DashboardPage";
import { ProfilePage } from "./components/ProfilePage";
import { RootLayout } from "./components/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: LandingPage },
      { path: "services", Component: ServicesPage },
      { path: "service/:id", Component: ServiceDetailPage },
      { path: "ai-assistant", Component: ChatbotPage },
      { path: "report", Component: ReportPage },
      { path: "analytics", Component: DashboardPage },
      { path: "profile", Component: ProfilePage },
    ],
  },
]);
