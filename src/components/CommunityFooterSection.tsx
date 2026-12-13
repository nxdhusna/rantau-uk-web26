import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contentData, DEMO_BANNER_TEXT, ModalType } from "../data/content";
import { RantauLogo } from "./BrandMark";

interface CommunityFooterProps {
  onOpenModal: (modal: ModalType) => void;
}

const getModalForCard = (title: string): ModalType => {
  switch (title) {
    case "Become a member":
      return "member";
    case "Volunteer":
      return "volunteer";
    case "Affiliate your association":
      return "affiliate";
    case "Partner with us":
    default:
      return "partner";
  }
};

export const CommunityFooterSection: React.FC<CommunityFooterProps> = ({
  onOpenModal,
}) => {
  const { optional_extras, contact, footer } = contentData;
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleDemoSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platform: string,
    handle: string
  ) => {
    e.preventDefault();
    setSocialNotice(
      `${platform} (${handle}) is a fictional demo handle — no external link.`
    );
  };

  return (
    <>
      {/* Community Voices & Get Involved */}
      <section
        id="join"
        aria-labelledby="community-heading"
        className="py-16 sm:py-24 bg-songket-light transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Community Voices (2 Testimonials) */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
                Community Voices
              </p>
              <h2
                id="community-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
              >
                Stories from anak rantau across Britain
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {optional_extras.testimonials.map((item, idx) => (
                <motion.figure
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="pasar-card bg-white dark:bg-[#131A4A] rounded-2xl border border-[#0B1033]/10 dark:border-[#F5C400]/30 p-7 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <blockquote className="font-display text-xl sm:text-2xl leading-relaxed text-[#0B1033] dark:text-[#F5F6FA]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="pt-4 border-t border-[#0B1033]/10 dark:border-[#F5C400]/20 text-sm">
                    <span className="font-semibold text-[#0B1033] dark:text-[#F5C400]">
                      {item.name}
                    </span>
                    <span
                      className="mx-2 text-[#475069] dark:text-[#C8CFE3]"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span className="text-[#475069] dark:text-[#C8CFE3]">
                      {item.context}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>

          {/* Get Involved (4 interactive cards) */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
                Get Involved
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]">
                Four ways to be part of Rantau UK
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {optional_extras.get_involved.map((card, idx) => (
                <motion.button
                  key={card.title}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => onOpenModal(getModalForCard(card.title))}
                  aria-label={`${card.title} — open form`}
                  className="pasar-card group text-left bg-white dark:bg-[#131A4A] rounded-xl border border-[#0B1033]/12 dark:border-[#F5C400]/30 p-6 flex flex-col justify-between gap-6 hover:border-[#0B1033] dark:hover:border-[#F5C400] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <h4 className="font-display text-xl font-semibold text-[#0B1033] dark:text-[#F5F6FA] group-hover:text-[#B4182D] dark:group-hover:text-[#F5C400] transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-sm text-[#475069] dark:text-[#DDE3F4] leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1033] dark:text-[#F5C400]">
                    <span>Get started</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Semantic Footer */}
      <footer className="bg-songket-dark text-[#F5F6FA] border-t border-white/10 dark:border-[#F5C400]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand & Demo Label */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <RantauLogo className="w-10 h-10 shrink-0" variant="dark" />
                <div>
                  <p className="font-display text-xl font-semibold text-[#F5F6FA]">
                    {contentData.about.name}
                  </p>
                  <p className="text-xs text-[#C8CFE3]">
                    {contentData.about.full_name}
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#DDE3F4] leading-relaxed max-w-sm">
                {contentData.about.tagline}{" "}
                <span className="italic text-[#C8CFE3]">
                  {contentData.about.full_name_malay}
                </span>
              </p>
              {/* Mandatory visible demo label in footer */}
              <p className="inline-block bg-[#F5C400] text-[#0B1033] text-xs font-semibold px-3 py-1.5 rounded-md">
                {DEMO_BANNER_TEXT}
              </p>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-4 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#F5C400]">
                Contact (Sample Details)
              </h2>
              <ul className="space-y-3 text-sm text-[#DDE3F4]">
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="w-4 h-4 text-[#F5C400] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs text-[#C8CFE3]">General</span>
                    <a
                      href="#"
                      onClick={(e) =>
                        handleDemoSocialClick(e, "General email", contact.email)
                      }
                      className="hover:text-[#F5C400] transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="w-4 h-4 text-[#F5C400] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs text-[#C8CFE3]">
                      Festival Rantau
                    </span>
                    <a
                      href="#"
                      onClick={(e) =>
                        handleDemoSocialClick(
                          e,
                          "Festival email",
                          contact.festival_email
                        )
                      }
                      className="hover:text-[#F5C400] transition-colors"
                    >
                      {contact.festival_email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[#F5C400] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs text-[#C8CFE3]">
                      Welfare Helpline
                    </span>
                    <span className="tabular-nums">{contact.helpline}</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#F5C400] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{contact.address}</span>
                </li>
              </ul>
            </div>

            {/* Social Handles strictly linked to "#" */}
            <div className="md:col-span-3 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#F5C400]">
                Follow Rantau UK
              </h2>
              <ul className="space-y-2.5 text-sm text-[#DDE3F4]">
                <li>
                  <a
                    href="#"
                    onClick={(e) =>
                      handleDemoSocialClick(
                        e,
                        "Instagram",
                        contact.social.instagram
                      )
                    }
                    className="hover:text-[#F5C400] transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="text-xs text-[#C8CFE3] w-20">
                      Instagram
                    </span>
                    <span className="font-medium">
                      {contact.social.instagram}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) =>
                      handleDemoSocialClick(e, "TikTok", contact.social.tiktok)
                    }
                    className="hover:text-[#F5C400] transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="text-xs text-[#C8CFE3] w-20">TikTok</span>
                    <span className="font-medium">{contact.social.tiktok}</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) =>
                      handleDemoSocialClick(
                        e,
                        "Facebook",
                        contact.social.facebook
                      )
                    }
                    className="hover:text-[#F5C400] transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="text-xs text-[#C8CFE3] w-20">
                      Facebook
                    </span>
                    <span className="font-medium">
                      {contact.social.facebook}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) =>
                      handleDemoSocialClick(
                        e,
                        "LinkedIn",
                        contact.social.linkedin
                      )
                    }
                    className="hover:text-[#F5C400] transition-colors inline-flex items-baseline gap-2"
                  >
                    <span className="text-xs text-[#C8CFE3] w-20">
                      LinkedIn
                    </span>
                    <span className="font-medium">
                      {contact.social.linkedin}
                    </span>
                  </a>
                </li>
              </ul>

              {socialNotice && (
                <p
                  role="status"
                  className="text-xs text-[#F5C400] bg-white/8 rounded-lg px-3 py-2 leading-relaxed"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Exact required footer.text */}
          <div className="pt-8 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#C8CFE3]">
            <p>{footer.text}</p>
            <p className="text-xs text-[#C8CFE3]">
              All times in UK time (Europe/London)
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
