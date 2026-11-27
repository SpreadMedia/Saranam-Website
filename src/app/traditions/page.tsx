import { PageHeader, TraditionCard } from "@/components/ui";
import { getTraditions } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Deeksha Traditions",
  description:
    "Guides to seven Deeksha traditions: Ayyappa Deeksha, Hanuman Mala, Bhavani Deeksha, Govinda Mala, Shiva Mala, Sai Baba Mala and Kanaka Maha Lakshmi Mala.",
  path: "/traditions",
});

export default async function TraditionsPage() {
  const traditions = (await getTraditions()).filter((t) => t.status === "active");
  return (
    <>
      <PageHeader
        eyebrow="Deeksha"
        title="Deeksha traditions"
        description="Each tradition has its own deity, disciplines, colours and season. Choose yours to read its Niyamalu, daily practices, rituals and chants."
        crumbs={[{ name: "Deeksha", href: "/traditions" }]}
      />
      <div className="container-page py-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {traditions.map((t) => (
            <li key={t.slug}>
              <TraditionCard t={t} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
