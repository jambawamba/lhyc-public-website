import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";
import { publicUrl } from "@/lib/site";

const APP_NAME = "Lake Harriet Yacht Club";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Public site for Lake Harriet Yacht Club — racing, youth sailing, and adaptive sailing on Lake Harriet in Minneapolis.",
      },
      { name: "theme-color", content: "#122033" },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "32x32", href: publicUrl("/favicon-32.png") },
      { rel: "shortcut icon", href: publicUrl("/favicon.ico") },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: publicUrl("/__grok/manifest.webmanifest") },
      { rel: "apple-touch-icon", href: publicUrl("/apple-touch-icon.png") },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,600&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Analytics />
        <Scripts />
      </body>
    </html>
  ),
});
