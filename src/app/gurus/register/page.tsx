import { RegisterPage } from "@/components/RegisterPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Register as a Guru Swamy",
  description: "Join SARANAM as a Guru Swamy: register through the Guru App, complete verification and guide your disciples.",
  path: "/gurus/register",
});

export default function GuruRegister() {
  return (
    <RegisterPage
      eyebrow="For Guru Swamies"
      title="Register as a Guru Swamy"
      description="Guide your disciples, share approved knowledge and announce events through the SARANAM Guru App."
      path="/gurus/register"
      parent={{ name: "Guru Swamies", href: "/gurus" }}
      ctaLabel={site.apps.guruRegistration ? "Start registration" : "See how to register"}
      ctaHref={site.apps.guruRegistration || "/apps/guru"}
      appHref="/apps/guru"
      steps={[
        { title: "Install the SARANAM Guru App", text: "Registration happens in the Guru App. The website does not create accounts." },
        { title: "Create your profile", text: "Add your name, photo, traditions, location and a public introduction." },
        { title: "Complete verification", text: "The SARANAM team verifies your details. You choose what appears publicly." },
        { title: "Appear in the directory", text: "Once verified, your public profile appears here with the verified badge." },
      ]}
      benefits={[
        "Manage disciples and share private instructions with them in the app",
        "Publish knowledge after editorial review",
        "Announce Padi Pujas, bhajans and satsangs",
        "A verified public profile for devotees to find you",
      ]}
    />
  );
}
