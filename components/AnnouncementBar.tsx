import React from "react";
import { siteConfig } from "@/lib/site-config";
import { Sparkles } from "lucide-react";

export function AnnouncementBar() {
  return (
    <aside
      aria-label="Announcement"
      className="bg-espresso text-cream text-xs py-2.5 px-4 text-center tracking-wider font-sans border-b border-espresso-light/40 relative z-30 transition-colors"
    >
      <div className="max-w-luxury mx-auto flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-rose shrink-0" aria-hidden="true" />
        <a
          href={siteConfig.announcement.linkHref}
          className="hover:text-rose transition-colors underline-offset-4 hover:underline"
        >
          <span>{siteConfig.announcement.text}</span>
        </a>
      </div>
    </aside>
  );
}
