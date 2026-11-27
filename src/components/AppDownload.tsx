import QRCode from "qrcode";
import { Smartphone } from "lucide-react";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

// Download CTA for the Devotee App. When the Play Store link is not yet
// configured, it says so plainly instead of pointing at a dead link.
export async function AppDownload({ compact = false }: { compact?: boolean }) {
  const playUrl = site.apps.devotee;
  const qrTarget = playUrl || absoluteUrl("/apps/devotee");
  const qr = await QRCode.toString(qrTarget, { type: "svg", margin: 1, color: { dark: "#4e1212", light: "#ffffff" } });

  return (
    <div className={`flex flex-col gap-6 ${compact ? "" : "sm:flex-row sm:items-center"}`}>
      <div className="flex flex-wrap gap-3">
        {playUrl ? (
          <a href={playUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
            <Smartphone className="h-4 w-4" aria-hidden /> Get it on Google Play
          </a>
        ) : (
          <span className="btn cursor-default border border-gold-soft/50 whitespace-nowrap text-gold-soft" aria-disabled>
            <Smartphone className="h-4 w-4" aria-hidden /> Google Play: coming soon
          </span>
        )}
      </div>
      {!compact && (
        <div className="flex items-center gap-4">
          <div
            className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 [&_svg]:block [&_svg]:h-full [&_svg]:w-full"
            role="img"
            aria-label={playUrl ? "QR code to install the SARANAM Devotee App" : "QR code to the SARANAM Devotee App page"}
            dangerouslySetInnerHTML={{ __html: qr }}
          />
          <p className="max-w-[12rem] text-sm leading-6 text-ivory/70">
            {playUrl ? "Scan to install on your Android phone." : "Scan to open the Devotee App page on your phone."}
          </p>
        </div>
      )}
    </div>
  );
}
