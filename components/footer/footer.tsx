"use client";

import Link from "next/link";
import { Instagram, Linkedin, Twitter, Mail, Heart } from "lucide-react";

const navigation = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Social Media Strategy", href: "#services" },
      { label: "Content Creation", href: "#services" },
      { label: "Brand Design", href: "#services" },
      { label: "Paid Advertising", href: "#services" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "#contact" },
      { label: "FAQ", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/marketingants", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/marketingants", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/marketingants", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@marketingants.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#FFB5A7]/20 bg-[#FFFAF7]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-display text-xl italic text-[#3D3D3D]">
              Marketing Ants
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#7A7A7A]">
              #your business Growth || Our Responsibility. We are a creative Social Media agency.
            </p>
            <p className="text-sm text-[#7A7A7A]">
              +977-9705666678
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF5EE] text-[#7A7A7A] transition-all hover:bg-[#FFB5A7]/30 hover:text-[#3D3D3D]"
                >
                  <social.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {navigation.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#7A7A7A]">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#7A7A7A] transition-colors hover:text-[#3D3D3D]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-[#FFB5A7]/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-[#7A7A7A]/60 md:flex-row">
            <p>
              &copy; {new Date().getFullYear()} Marketing Ants. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Made with <Heart className="h-3 w-3 text-[#FF9A9E]" /> by Marketing Ants
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
