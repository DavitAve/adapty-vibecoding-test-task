import InfoSectionHead from "./InfoSectionHead";
import InfoSectionIntegrations from "./InfoSectionIntegrations";
import InfoSectionNoCodePaywallBuilder from "./InfoSectionNoCodePaywallBuilder";
import InfoSectionRefundSaver from "./InfoSectionRefundSaver";
import InfoSectionSubscriptionAnalytics from "./InfoSectionSubscriptionAnalytics";
import InfoSectionWebFunnels from "./InfoSectionWebFunnels";

const InfoSection = () => {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <InfoSectionHead />
        <InfoSectionRefundSaver />
        <InfoSectionSubscriptionAnalytics />
        <InfoSectionNoCodePaywallBuilder />
        <InfoSectionWebFunnels />
        <InfoSectionIntegrations />
      </div>
    </section>
  );
};

export default InfoSection;
