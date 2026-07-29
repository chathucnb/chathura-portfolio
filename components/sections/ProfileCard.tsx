import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaBehance, FaDribbble, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { SiFiverr } from "react-icons/si";
import { site } from "@/content/site";
import { connectLinks } from "@/content/connect";

const iconMap: Record<string, IconType> = {
  LinkedIn: FaLinkedin,
  Behance: FaBehance,
  Dribbble: FaDribbble,
  Instagram: FaInstagram,
  Fiverr: SiFiverr,
  WhatsApp: FaWhatsapp,
};

export function ProfileCard() {
  return (
    <div className="w-full max-w-[364px] overflow-hidden rounded-2xl border border-ink/10">
      <div className="h-[3px] bg-accent" />

      <div className="relative aspect-[4/5]">
        <Image
          src="/images/mission-card-portrait.jpg"
          alt={site.fullName}
          fill
          sizes="364px"
          className="object-cover object-top"
        />

        <Link
          href={`mailto:${site.email}`}
          className="group absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/90 py-2.5 pr-2.5 pl-4"
        >
          <span className="text-[11px] font-semibold tracking-[0.1em] text-paper uppercase">
            {site.headerCta} <span className="text-paper/40">/{site.brand}</span>
          </span>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-paper transition-transform duration-300 group-hover:translate-x-0.5">
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-sm bg-accent" />
            <span className="text-xs font-semibold tracking-tight text-ink uppercase">
              {site.fullName}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            {connectLinks.map((link) => {
              const Icon = iconMap[link.label];
              if (!Icon) return null;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-ink/40 transition-colors duration-300 hover:text-accent"
                >
                  <Icon size={13} />
                </a>
              );
            })}
          </div>
        </div>

        <dl className="mt-4 flex flex-col gap-2 border-t border-ink/10 pt-4">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[10px] font-semibold tracking-[0.1em] text-ink/40 uppercase">
              Profession
            </dt>
            <dd className="text-right text-[11px] font-semibold text-ink uppercase">
              {site.shortRole}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[10px] font-semibold tracking-[0.1em] text-ink/40 uppercase">
              Location
            </dt>
            <dd className="text-right text-[11px] font-semibold text-ink uppercase">
              {site.location}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
