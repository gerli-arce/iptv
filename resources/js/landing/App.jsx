import { useCallback, useState } from "react";
import CatalogShowcase from "./components/catalog/CatalogShowcase";
import ContentGate from "./components/catalog/ContentGate";
import Header from "./components/layout/Header";
import LeadModal from "./components/layout/LeadModal";
import ManualModal from "./components/layout/ManualModal";
import About from "./components/sections/About";
import Downloads from "./components/sections/Downloads";
import Faq from "./components/sections/Faq";
import Features from "./components/sections/Features";
import Hero from "./components/sections/Hero";
import Pricing from "./components/sections/Pricing";
import Testimonials from "./components/sections/Testimonials";
import FloatingActions from "./components/ui/FloatingActions";
import { DEMO_LEAD, FOOTER_LINKS, FOOTER_TEXT, TRIAL_ENABLED, TRIAL_URL, planLead } from "./data/constants";
import { InstallHost } from "../spa/InstallApp";
import SeasonalTheme from "./seasonal/SeasonalTheme";
import { useSeasonal } from "./seasonal/SeasonalContext";
import { FooterGreeting } from "./seasonal/christmas/ChristmasDecorations";

const TRIAL_HASH = "#prueba-gratis";

// Enlaces antiguos a /#prueba-gratis: con la prueba automatica activa van a su pagina propia.
if (TRIAL_ENABLED && window.location.hash === TRIAL_HASH) {
  window.location.replace(TRIAL_URL);
}

function LandingApp() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Con la prueba automatica apagada, /#prueba-gratis (y /prueba-gratis, que redirige aqui) abre la demo por WhatsApp.
  const [lead, setLead] = useState(() => (window.location.hash === TRIAL_HASH && !TRIAL_ENABLED ? DEMO_LEAD : null));

  // Canal o titulo elegido en la vitrina publica (abre la invitacion a probar o iniciar sesion).
  const [gateItem, setGateItem] = useState(null);
  const closeGate = useCallback(() => setGateItem(null), []);
  const openDemo = useCallback(() => setLead(DEMO_LEAD), []);

  const closeLead = () => {
    setLead(null);
    // Sin el hash, recargar la pagina no vuelve a abrir el formulario.
    if (window.location.hash === TRIAL_HASH) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <SeasonalTheme>
    <div className="relative min-h-screen overflow-x-hidden bg-ink font-display text-zinc-100 antialiased selection:bg-coral/30">
      <ManualModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <LeadModal lead={lead} onClose={closeLead} />
      <ContentGate item={gateItem} trialHref={TRIAL_ENABLED ? TRIAL_URL : null} onOpenDemo={openDemo} onClose={closeGate} />

      <div className="relative z-10">
        <InstallHost />
        <Header />
        <main>
          <Hero trialHref={TRIAL_ENABLED ? TRIAL_URL : null} onOpenDemo={openDemo} />
          <CatalogShowcase onSelect={setGateItem} />
          <About />
          <Features />
          <Downloads onOpenManual={() => setIsModalOpen(true)} />
          <Pricing onSelectPlan={(plan) => setLead(planLead(plan))} />
          <Testimonials />
          <Faq />
        </main>
        <Footer />

        <FloatingActions onOpenManual={() => setIsModalOpen(true)} />
      </div>
    </div>
    </SeasonalTheme>
  );
}

function Footer() {
  const { christmas } = useSeasonal();

  return (
    <footer className="border-t border-white/[0.06] py-6">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {christmas && <FooterGreeting />}
        <nav aria-label="Enlaces legales" className="mb-3 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
          {FOOTER_TEXT}
        </p>
      </div>
    </footer>
  );
}

export default LandingApp;
