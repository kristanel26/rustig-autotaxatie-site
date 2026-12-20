import { Suspense, lazy, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider, Navigate, type RouteObject } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { LEGACY_REDIRECTS } from "@/lib/legacyRedirects";
import ProtectedRoute from "@/components/internal/ProtectedRoute";
import RouteFallback from "@/components/RouteFallback";

const ChatWidget = lazy(() => import("@/components/ChatWidget"));
const Index = lazy(() => import("./pages/Index"));

// Public pages — lazy
const CamperTaxatie = lazy(() => import("./pages/CamperTaxatie"));
const MotorTaxatie = lazy(() => import("./pages/MotorTaxatie"));
const OldtimerTaxatie = lazy(() => import("./pages/OldtimerTaxatie"));
const YoungtimerTaxatie = lazy(() => import("./pages/YoungtimerTaxatie"));
const FoodtruckTaxatie = lazy(() => import("./pages/FoodtruckTaxatie"));
const Schadevaststelling = lazy(() => import("./pages/Schadevaststelling"));
const BpmVoorbereiding = lazy(() => import("./pages/BpmVoorbereiding"));
const BpmTaxatie = lazy(() => import("./pages/BpmTaxatie"));
const BpmMotorTaxatie = lazy(() => import("./pages/BpmMotorTaxatie"));
const BpmCamperTaxatie = lazy(() => import("./pages/BpmCamperTaxatie"));
const WevTaxatie = lazy(() => import("./pages/WevTaxatie"));
const WevStappenplan = lazy(() => import("./pages/WevStappenplan"));
const VerzekeringstaxatieInfo = lazy(() => import("./pages/VerzekeringstaxatieInfo"));
const Contact = lazy(() => import("./pages/Contact"));
const FAQ = lazy(() => import("./pages/FAQ"));
const NotFound = lazy(() => import("./pages/NotFound"));
const StappenplanBpmAangifte = lazy(() => import("./pages/StappenplanBpmAangifte"));
const CamperTaxatieStappenplan = lazy(() => import("./pages/CamperTaxatieStappenplan"));
const VerzekeringstaxatieStappenplan = lazy(() => import("./pages/VerzekeringstaxatieStappenplan"));
const OldtimerTaxatieStappenplan = lazy(() => import("./pages/OldtimerTaxatieStappenplan"));
const YoungtimerTaxatieStappenplan = lazy(() => import("./pages/YoungtimerTaxatieStappenplan"));
const MotorTaxatieStappenplan = lazy(() => import("./pages/MotorTaxatieStappenplan"));
const FoodtruckTaxatieStappenplan = lazy(() => import("./pages/FoodtruckTaxatieStappenplan"));
const Nieuws = lazy(() => import("./pages/Nieuws"));
const OverOns = lazy(() => import("./pages/OverOns"));
const Privacyverklaring = lazy(() => import("./pages/Privacyverklaring"));
const AlgemeneVoorwaarden = lazy(() => import("./pages/AlgemeneVoorwaarden"));
const Erkenningen = lazy(() => import("./pages/Erkenningen"));
const AutoTaxerenVerzekering = lazy(() => import("./pages/AutoTaxerenVerzekering"));
const OldtimerTaxatieVerzekering = lazy(() => import("./pages/OldtimerTaxatieVerzekering"));
const FiscaleWaardeYoungtimer = lazy(() => import("./pages/FiscaleWaardeYoungtimer"));
const OldtimerTaxatieAanHuis = lazy(() => import("./pages/OldtimerTaxatieAanHuis"));
const WaardeverminderingNaSchade = lazy(() => import("./pages/WaardeverminderingNaSchade"));
const Praktijkvoorbeelden = lazy(() => import("./pages/Praktijkvoorbeelden"));
const Klachtenregeling = lazy(() => import("./pages/Klachtenregeling"));
const EigenArtikel = lazy(() => import("./pages/EigenArtikel"));
const CamperInformatieformulier = lazy(() => import("./pages/CamperInformatieformulier"));
const FoodtruckInformatieformulier = lazy(() => import("./pages/FoodtruckInformatieformulier"));

// Internal pages — lazy
const Login = lazy(() => import("./pages/internal/Login"));
const Dashboard = lazy(() => import("./pages/internal/Dashboard"));
const Reports = lazy(() => import("./pages/internal/Reports"));
const Reminders = lazy(() => import("./pages/internal/Reminders"));
const Rapportage = lazy(() => import("./pages/internal/Rapportage"));
const Customers = lazy(() => import("./pages/internal/Customers"));
const CustomerDetail = lazy(() => import("./pages/internal/CustomerDetail"));
const NewReport = lazy(() => import("./pages/internal/NewReport"));
const ReportDetail = lazy(() => import("./pages/internal/ReportDetail"));
const EditReport = lazy(() => import("./pages/internal/EditReport"));
const PDFCover = lazy(() => import("./pages/internal/PDFCover"));
const PDFVehicleData = lazy(() => import("./pages/internal/PDFVehicleData"));
const PDFAppraisalFindings = lazy(() => import("./pages/internal/PDFAppraisalFindings"));
const PDFValuation = lazy(() => import("./pages/internal/PDFValuation"));
const PDFPhotos = lazy(() => import("./pages/internal/PDFPhotos"));
const PDFPreview = lazy(() => import("./pages/internal/PDFPreview"));

const queryClient = new QueryClient();

const isInternalRoute = (path: string) => path.startsWith("/intern");

interface AppProps {
  // Alleen gebruikt bij het vooraf opbouwen van de HTML tijdens de build.
  routerElement?: ReactNode;
  pathname?: string;
}

const AppProviders = ({ routerElement, pathname }: AppProps) => {
  const currentPath = pathname ?? window.location.pathname;
  const internal = isInternalRoute(currentPath);
  const [AuthProviderComponent, setAuthProviderComponent] =
    useState<ComponentType<{ children: ReactNode }> | null>(null);

  useEffect(() => {
    if (!internal) return;

    let mounted = true;

    import("@/contexts/AuthContext").then((module) => {
      if (mounted) {
        setAuthProviderComponent(() => module.AuthProvider);
      }
    });

    return () => {
      mounted = false;
    };
  }, [internal]);

  const content = (
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {routerElement ?? <RouterProvider router={getBrowserRouter()} fallbackElement={<RouteFallback />} />}
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </TooltipProvider>
  );

  if (!internal) {
    return content;
  }

  if (!AuthProviderComponent) {
    return <RouteFallback />;
  }

  return <AuthProviderComponent>{content}</AuthProviderComponent>;
};

const withSuspense = (node: ReactNode) => (
  <Suspense fallback={<RouteFallback />}>{node}</Suspense>
);

export const routes: RouteObject[] = [
  // Public website routes
  { path: "/", element: withSuspense(<Index />) },
  { path: "/camper-taxatie", element: withSuspense(<CamperTaxatie />) },
  { path: "/motor-taxatie", element: withSuspense(<MotorTaxatie />) },
  { path: "/oldtimer-taxatie", element: withSuspense(<OldtimerTaxatie />) },
  { path: "/youngtimer-taxatie", element: withSuspense(<YoungtimerTaxatie />) },
  { path: "/foodtruck-taxatie", element: withSuspense(<FoodtruckTaxatie />) },
  { path: "/schadevaststelling", element: withSuspense(<Schadevaststelling />) },
  { path: "/bpm-voorbereiding", element: withSuspense(<BpmVoorbereiding />) },
  { path: "/bpm-taxatie", element: withSuspense(<BpmTaxatie />) },
  { path: "/bpm-motor-taxatie", element: withSuspense(<BpmMotorTaxatie />) },
  { path: "/bpm-camper-taxatie", element: withSuspense(<BpmCamperTaxatie />) },
  { path: "/wev-taxatie", element: withSuspense(<WevTaxatie />) },
  { path: "/wev-stappenplan", element: withSuspense(<WevStappenplan />) },
  { path: "/verzekeringstaxatie", element: withSuspense(<VerzekeringstaxatieInfo />) },
  { path: "/verzekeringstaxatie-info", element: <Navigate to="/verzekeringstaxatie" replace /> },
  { path: "/contact", element: withSuspense(<Contact />) },
  { path: "/faq", element: withSuspense(<FAQ />) },
  { path: "/blog", element: <Navigate to="/nieuws" replace /> },
  { path: "/stappenplan-bpm-aangifte", element: withSuspense(<StappenplanBpmAangifte />) },
  { path: "/camper-taxatie-stappenplan", element: withSuspense(<CamperTaxatieStappenplan />) },
  { path: "/camper-informatieformulier", element: withSuspense(<CamperInformatieformulier />) },
  { path: "/verzekering-stappenplan", element: withSuspense(<VerzekeringstaxatieStappenplan />) },
  { path: "/oldtimer-taxatie-stappenplan", element: withSuspense(<OldtimerTaxatieStappenplan />) },
  { path: "/youngtimer-taxatie-stappenplan", element: withSuspense(<YoungtimerTaxatieStappenplan />) },
  { path: "/motor-taxatie-stappenplan", element: withSuspense(<MotorTaxatieStappenplan />) },
  { path: "/foodtruck-taxatie-stappenplan", element: withSuspense(<FoodtruckTaxatieStappenplan />) },
  { path: "/foodtruck-informatieformulier", element: withSuspense(<FoodtruckInformatieformulier />) },
  { path: "/nieuws", element: withSuspense(<Nieuws />) },
  { path: "/nieuws/:slug", element: withSuspense(<EigenArtikel />) },
  { path: "/privacyverklaring", element: withSuspense(<Privacyverklaring />) },
  { path: "/algemene-voorwaarden", element: withSuspense(<AlgemeneVoorwaarden />) },
  { path: "/erkenningen", element: withSuspense(<Erkenningen />) },
  { path: "/praktijkvoorbeelden", element: withSuspense(<Praktijkvoorbeelden />) },
  { path: "/auto-taxeren-voor-verzekering", element: withSuspense(<AutoTaxerenVerzekering />) },
  { path: "/oldtimer-taxatie-verzekering", element: withSuspense(<OldtimerTaxatieVerzekering />) },
  { path: "/fiscale-waarde-youngtimer", element: withSuspense(<FiscaleWaardeYoungtimer />) },
  { path: "/oldtimer-taxatie-aan-huis", element: withSuspense(<OldtimerTaxatieAanHuis />) },
  { path: "/waardevermindering-auto-na-schade", element: withSuspense(<WaardeverminderingNaSchade />) },
  { path: "/klachtenregeling", element: withSuspense(<Klachtenregeling />) },
  { path: "/over-ons", element: withSuspense(<OverOns />) },
  { path: "/werkwijze", element: <Navigate to="/over-ons" replace /> },

  // Doorverwijzingen van de oude WordPress-adressen
  ...Object.entries(LEGACY_REDIRECTS).map(([path, to]) => ({
    path,
    element: <Navigate to={to} replace />,
  })),

  // Internal routes - Login is public
  { path: "/intern/login", element: withSuspense(<Login />) },

  // Internal routes - Protected
  { path: "/intern/dashboard", element: withSuspense(<ProtectedRoute><Dashboard /></ProtectedRoute>) },
  { path: "/intern/rapporten", element: withSuspense(<ProtectedRoute><Reports /></ProtectedRoute>) },
  { path: "/intern/herinneringen", element: withSuspense(<ProtectedRoute><Reminders /></ProtectedRoute>) },
  { path: "/intern/rapportage", element: withSuspense(<ProtectedRoute><Rapportage /></ProtectedRoute>) },
  { path: "/intern/klanten", element: withSuspense(<ProtectedRoute><Customers /></ProtectedRoute>) },
  { path: "/intern/klanten/:id", element: withSuspense(<ProtectedRoute><CustomerDetail /></ProtectedRoute>) },
  { path: "/intern/nieuw-rapport", element: withSuspense(<ProtectedRoute><NewReport /></ProtectedRoute>) },
  { path: "/intern/rapport/:id", element: withSuspense(<ProtectedRoute><ReportDetail /></ProtectedRoute>) },
  { path: "/intern/rapport/:id/bewerken", element: withSuspense(<ProtectedRoute><EditReport /></ProtectedRoute>) },
  { path: "/intern/pdf/voorblad/:id", element: withSuspense(<ProtectedRoute><PDFCover /></ProtectedRoute>) },
  { path: "/intern/pdf/voertuiggegevens/:id", element: withSuspense(<ProtectedRoute><PDFVehicleData /></ProtectedRoute>) },
  { path: "/intern/pdf/taxateurbevindingen/:id", element: withSuspense(<ProtectedRoute><PDFAppraisalFindings /></ProtectedRoute>) },
  { path: "/intern/pdf/waarde/:id", element: withSuspense(<ProtectedRoute><PDFValuation /></ProtectedRoute>) },
  { path: "/intern/pdf/fotos/:id", element: withSuspense(<ProtectedRoute><PDFPhotos /></ProtectedRoute>) },
  { path: "/intern/pdf/preview/:id", element: withSuspense(<ProtectedRoute><PDFPreview /></ProtectedRoute>) },

  // Catch-all
  { path: "*", element: withSuspense(<NotFound />) },
];

let browserRouter: ReturnType<typeof createBrowserRouter> | null = null;
const getBrowserRouter = () => (browserRouter ??= createBrowserRouter(routes));

const App = (props: AppProps) => (
  <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" disableTransitionOnChange>
    <QueryClientProvider client={queryClient}>
      <AppProviders {...props} />
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
