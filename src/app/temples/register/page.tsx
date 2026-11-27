import { RegisterPage } from "@/components/RegisterPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Register Your Temple",
  description: "Bring your temple to SARANAM: register through the Temple App, complete verification and share timings and events.",
  path: "/temples/register",
});

export default function TempleRegister() {
  return (
    <RegisterPage
      eyebrow="For temples"
      title="Register Your Temple"
      description="Share timings, events, pooja information and seva opportunities with devotees through the SARANAM Temple App."
      path="/temples/register"
      parent={{ name: "Temples", href: "/temples" }}
      ctaLabel={site.apps.templeRegistration ? "Start registration" : "See how to register"}
      ctaHref={site.apps.templeRegistration || "/apps/temple"}
      appHref="/apps/temple"
      steps={[
        { title: "Install the SARANAM Temple App", text: "An authorised temple representative registers in the Temple App." },
        { title: "Add temple details", text: "Name, deity, address, location, timings and photographs." },
        { title: "Complete verification", text: "The SARANAM team verifies the temple and its representative." },
        { title: "Go live", text: "Your verified temple profile and public events appear on the website and in the Devotee App." },
      ]}
      benefits={[
        "A verified temple profile with timings and directions",
        "Publish Padi Pujas, festivals and annadhanam",
        "Share pooja information and volunteering needs",
        "Reach devotees in the Devotee App",
      ]}
    />
  );
}
