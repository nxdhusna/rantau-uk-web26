import React from "react";
import { motion } from "motion/react";
import { contentData } from "../data/content";
import { CommitteeAvatar } from "./CommitteeAvatars";

export const CommitteeSection: React.FC = () => {
  const { committee } = contentData;

  return (
    <section
      id="committee"
      aria-labelledby="committee-heading"
      className="py-16 sm:py-24 bg-white dark:bg-[#0B1033] border-t border-[#0B1033]/8 dark:border-[#F5C400]/25 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading & Term */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
              04. Committee · {committee.term}
            </p>
            <h2
              id="committee-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
            >
              The volunteers keeping the network running
            </h2>
            <p className="text-base sm:text-lg text-[#475069] dark:text-[#C8CFE3]">
              {committee.intro}
            </p>
          </div>
          <p className="text-sm font-medium text-[#0B1033] dark:text-[#F5C400] tabular-nums">
            Term: {committee.term}
          </p>
        </div>

        {/* Responsive Grid of all 8 Committee Members */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {committee.members.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
              className="pasar-card bg-[#F5F6FA] dark:bg-[#131A4A] rounded-xl border border-[#0B1033]/10 dark:border-[#F5C400]/25 p-6 flex flex-col justify-between gap-5 hover:border-[#0B1033]/30 dark:hover:border-[#F5C400]/60 transition-colors"
            >
              <div className="space-y-4">
                {/* Avatar + Name + Role */}
                <div className="flex items-center gap-3.5">
                  <CommitteeAvatar name={member.name} />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[#0B1033] dark:text-[#F5F6FA] leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#B4182D] dark:text-[#F5C400] mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Unboxed Hometown -> UK Base metadata */}
                <p className="text-xs text-[#475069] dark:text-[#C8CFE3] font-medium">
                  From {member.hometown}{" "}
                  <span aria-hidden="true">·</span> Based in {member.uk_base}
                </p>

                {/* Bio */}
                <p className="text-sm text-[#2C3553] dark:text-[#DDE3F4] leading-relaxed">
                  {member.bio}
                </p>
              </div>

              {/* Quote separated cleanly by hairline divider */}
              <blockquote className="pt-4 border-t border-[#0B1033]/10 dark:border-[#F5C400]/20 font-display italic text-sm text-[#0B1033] dark:text-[#F5F6FA] leading-relaxed">
                “{member.quote}”
              </blockquote>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
