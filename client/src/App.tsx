import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";

// Pages
import Home from "./pages/Home";
import Token from "./pages/Token";
import Governanca from "./pages/Governanca";
import Comites from "./pages/Comites";
import Roadmap from "./pages/Roadmap";
import NotFound from "./pages/NotFound";
import Perfil from "./pages/Perfil";
import PropostaDetalhes from "./pages/PropostaDetalhes";
import Admin from "./pages/Admin";
import Manifesto from "./pages/Manifesto";
import Mapa from "./pages/Mapa";
import Cadastro from "./pages/Cadastro";
import DashboardComite from "./pages/DashboardComite";
import Simulacao from "./pages/Simulacao";
import { Web3Provider } from "./components/Web3Provider";
import { NotificationProvider } from "./contexts/NotificationContext";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/token" component={Token} />
        <Route path="/governanca" component={Governanca} />
        <Route path="/proposta/:id" component={PropostaDetalhes} />
        <Route path="/comites" component={Comites} />
        <Route path="/roadmap" component={Roadmap} />
        <Route path="/perfil" component={Perfil} />
        <Route path="/admin" component={Admin} />
        <Route path="/manifesto" component={Manifesto} />
        <Route path="/mapa" component={Mapa} />
        <Route path="/cadastro" component={Cadastro} />
        <Route path="/dashboard-comite" component={DashboardComite} />
        <Route path="/simulacao" component={Simulacao} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Web3Provider>
        <ThemeProvider defaultTheme="light" storageKey="pavao-cripto-theme">
          <NotificationProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </NotificationProvider>
        </ThemeProvider>
      </Web3Provider>
    </ErrorBoundary>
  );
}

export default App;
