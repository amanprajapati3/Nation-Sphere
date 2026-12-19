import Image from "next/image";
import Link from "next/link";
import { Headphones, Mail, MapPin, Phone } from "lucide-react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { site } from "@/data";
import type { NationsphereFooterData, SectionProps } from "@/data";

const socialIcons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
};

export default function Footer({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereFooterData>) {
  const content = data ?? site.footer;
  const { contact } = content;

  const headingClasses =
    "relative mb-6 pb-3 text-lg font-bold text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-10 after:rounded-full after:bg-[#F26A1B]";
  const linkClasses =
    "inline-block text-sm text-white/70 transition-all duration-200 hover:translate-x-1 hover:text-[#F26A1B]";

  return (
    <footer className={`bg-[#0B1F3D] text-white ${className}`}>
      <div
        className={`mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-20 ${contentClassName}`}
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-4">
            <Link href="/" aria-label={content.siteName} className="inline-block">
              <Image
                src={content.logoImage}
                alt={`${content.siteName} logo`}
                width={220}
                height={55}
                className="h-11 w-auto sm:h-14 md:h-20"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              {content.desc}
            </p>

            <p className="mt-6 text-sm font-semibold text-white">
              {content.socialTitle}
            </p>
            <ul className="mt-3 flex items-center gap-3">
              {content.socialLinks.map((social) => {
                const Icon = socialIcons[(social as { icon?: string }).icon || ""] || socialIcons[social.platform];
                return (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#F26A1B] hover:bg-[#F26A1B] hover:text-white"
                    >
                      {Icon ? <Icon className="h-[18px] w-[18px]" /> : social.name[0]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Link columns */}
          {content.columns.map((column, i) => (
            <div
              key={column.title}
              className={
                i === 0
                  ? "col-span-1 lg:col-span-2"
                  : "col-span-1 lg:col-span-3"
              }
            >
              <h3 className={headingClasses}>{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClasses}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h3 className={headingClasses}>{contact.title}</h3>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F26A1B]/15 text-[#F26A1B]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-semibold text-white">
                    {contact.addressLabel}
                  </span>
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F26A1B]/15 text-[#F26A1B]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-semibold text-white">
                    {contact.phoneLabel}
                  </span>
                  <a
                    href={contact.phone.href}
                    className="transition-colors hover:text-[#F26A1B]"
                  >
                    {contact.phone.label}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F26A1B]/15 text-[#F26A1B]">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-semibold text-white">
                    {contact.emailLabel}
                  </span>
                  <a
                    href={contact.email.href}
                    className="break-all transition-colors hover:text-[#F26A1B]"
                  >
                    {contact.email.label}
                  </a>
                </span>
              </li>
              {contact.supportLabel && (
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F26A1B]/15 text-[#F26A1B]">
                    <Headphones className="h-4 w-4" />
                  </span>
                  <span className="font-semibold text-white">
                    {contact.supportLabel}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-sm text-white/60 sm:flex-row sm:text-left">
          <p>
            {content.copyright}{" "}
            <a href={content.href} className="text-white hover:text-orange-500">
              {content.suffix}
            </a>
          </p>
          <ul className="flex items-center gap-6">
            {content.legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-[#F26A1B]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}     