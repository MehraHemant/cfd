import React from "react";
import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  MessageIcon,
  PhoneCallIcon,
  TelephoneIcon,
  YoutubeIcon,
} from "@/icons";

const socialIcons = {
  youtube: { Icon: YoutubeIcon, className: "w-8 h-8" },
  instagram: { Icon: InstagramIcon, className: "w-6 h-6" },
  facebook: { Icon: FacebookIcon, className: "w-5 h-5" },
};

export function Footer({ settings }) {
  const { emails = [], phones = [], address, socialLinks = [] } = settings ?? {};
  return (
    <section className="bg-primary py-6 text-white">
      <div className="flex flex-wrap justify-center max-sm:text-xs gap-x-5 italic max-sm:gap-1 mb-2">
        {emails.map((email) => (
          <a key={email} href={`mailto:${email}`} className="flex items-center gap-2 max-sm:gap-1">
            <span className="h-4 w-5 max-sm:h-4 max-sm:w-4">
              <MessageIcon />
            </span>
            <h3 className="max-sm:text-sm">{email}</h3>
          </a>
        ))}
      </div>
      <div className="flex justify-center items-center w-full flex-wrap gap-x-3 gap-y-1 max-sm:text-sm mb-2 py-2 max-sm:gap-x-3">
        {phones.map(({ _key, number, display, kind }, idx) => (
          <React.Fragment key={_key}>
            {idx > 0 && <span className=" max-sm:hidden block">|</span>}
            <div className="flex items-center gap-2 max-sm:gap-1">
              <span className="h-5 w-5 max-sm:h-4 max-sm:w-4">
                {kind === "landline" ? <TelephoneIcon /> : <PhoneCallIcon />}
              </span>
              <a href={`tel:${number.replace(/\s+/g, "")}`}>{display || number}</a>
            </div>
          </React.Fragment>
        ))}
      </div>
      {address && (
        <address className="mx-auto w-fit text-center px-3 max-sm:text-sm/tight font-light">
          {address}
        </address>
      )}
      <div className="pt-4 flex items-center justify-center gap-3 py-2">
        {socialLinks.map(({ _key, platform, url }) => {
          const social = socialIcons[platform];
          if (!social) return null;
          const { Icon, className } = social;
          return (
            <Link key={_key} href={url} target="_blank" className={className} aria-label={platform}>
              <Icon />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
