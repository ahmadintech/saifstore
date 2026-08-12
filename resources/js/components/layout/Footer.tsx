import {
  ArrowRight,
  Globe,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Share2,
  Lock,
} from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import CookieConsent from "./CookieConsent";

export default function Footer() {
  const { globalSettings } = usePage<any>().props;
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert("Thank you for subscribing to Alhakeem Bookstore!");
      setEmail("");
    }
  };

  const footerSections = [
    {
      title: "Shop",
      links: [
        { href: "/shop", label: "All Products" },
        { href: "/shop?category=stationery", label: "Stationery" },
        { href: "/shop?filter=sale", label: "Sale" },
        { href: "/shop?filter=recommended", label: "Recommended" },
      ],
    },
    {
      title: "Customer Care",
      links: [
        { href: "/contact", label: "Contact Us" },
        { href: "/faq", label: "FAQ & Help" },
        { href: "/track-order", label: "Track Order" },
        { href: "/returns", label: "Returns & Exchanges" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About Us" },
        { href: "/contact", label: "Location & Contact" },
        { href: "/admin", label: "Admin Portal" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
        { href: "/returns", label: "Refund Policy" },
        { href: "/cookies", label: "Cookie Policy" },
      ],
    },
  ];

  const socialLinks = [
    { href: globalSettings?.social_facebook || "https://facebook.com/alhakeembooks", label: "Facebook" },
    { href: globalSettings?.social_instagram || "https://instagram.com/alhakeembooks", label: "Instagram" },
    { href: globalSettings?.social_twitter || "https://twitter.com/alhakeembooks", label: "Twitter / X" },
    { href: globalSettings?.social_whatsapp || "https://wa.me/2347084500216", label: "WhatsApp" },
    { href: globalSettings?.social_linkedin || "https://linkedin.com/company/alhakeembooks", label: "LinkedIn" },
    { href: globalSettings?.social_youtube || "https://youtube.com/@alhakeembooks", label: "YouTube" },
  ].filter(link => link.href && link.href !== "#" && link.href !== "");

  return (
    <footer className="bg-background border-t border-border relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 border-b border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Stay in the loop
            </h3>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter for new book arrivals, reading recommendations, and exclusive offers.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex max-w-md mx-auto gap-2"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 sm:h-14 text-base px-4 sm:px-6 rounded-lg"
                required
              />
              <Button
                type="submit"
                className="h-12 sm:h-14 px-6 sm:px-8 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <ArrowRight className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </div>

        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            <div className="lg:col-span-2">
              <Link
                className="inline-flex items-center gap-3 mb-4 hover:opacity-90 transition-opacity"
                href="/"
                aria-label="Alhakeem Book Store Home"
              >
                <img
                  src="/images/logo-icon.png"
                  alt="Alhakeem Bookstore Logo"
                  className="h-14 sm:h-16 w-auto object-contain rounded-lg shadow-sm"
                />
                <span className="text-2xl font-black tracking-tight text-gray-900">
                  ALHAKEEM<span className="text-primary font-black">BOOKS</span>
                </span>
              </Link>
              <p className="text-base text-muted-foreground mb-6 max-w-sm whitespace-pre-wrap">
                {globalSettings?.footer_about || "Discover books and stationery that inspire curiosity and learning. Quality reads meet everyday essentials."}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-base text-muted-foreground">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <span>{globalSettings?.footer_address || globalSettings?.store_address || "Bama Road, beside Hadiza and Sadiq Filling Station, Maiduguri, Borno State"}</span>
                </div>

                <div className="flex items-center gap-3 text-base text-muted-foreground">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <span>{globalSettings?.footer_phone || globalSettings?.store_phone || "0708 450 0216"}</span>
                </div>

                <div className="flex items-center gap-3 text-base text-muted-foreground">
                  <Mail className="h-5 w-5 text-primary shrink-0" />
                  <span>{globalSettings?.footer_email || globalSettings?.store_email || "hello@alhakeembookstore.com"}</span>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Connect With Us</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white rounded-lg transition-all"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {footerSections.map((section) => (
              <div key={section.title}>
                <h4 className="font-semibold text-foreground mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{globalSettings?.footer_copyright || "© 2026 Alhakeem Book Store. All Rights Reserved."}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">{globalSettings?.footer_powered_by || "Powered by ahmadintech"}</p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <Link
              href="/privacy"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/returns"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Returns
            </Link>
            <Link
              href="/cookies"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Cookies
            </Link>
            <Link
              href="/admin"
              className="text-primary font-medium hover:underline flex items-center gap-1"
            >
              <Lock className="w-3.5 h-3.5" /> Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Cookie Consent Banner */}
      <CookieConsent />
    </footer>
  );
}
