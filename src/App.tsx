import CodeSection from "./components/CodeSection";
import HelpSection from "./components/HelpSection";
import HeroSection from "./components/HeroSection";
import InfoSection from "./components/InfoSection/InfoSection";
import SDKSection from "./components/SDKSection";
import SLASection from "./components/SLASection";
import TrustSection from "./components/TrustSection";

function App() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <TrustSection />
      <HelpSection />
      <SLASection />
      <CodeSection />
      <SDKSection />
      <InfoSection />
    </div>
  );
}

export default App;
