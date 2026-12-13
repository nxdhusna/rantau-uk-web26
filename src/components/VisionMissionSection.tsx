import React from "react";
import { motion } from "motion/react";
import { HeartHandshake, Link2, Sprout } from "lucide-react";
import { contentData } from "../data/content";
import { WauKiteIcon } from "./BrandMark";

const getCommitmentIcon = (title: string) => {
  switch (title) {
    case "Connect":
      return <Link2 className="w-5 h-5" aria-hidden="true" />;
    case "Support":
      return <HeartHandshake className="w-5 h-5" aria-hidden="true" />;
    case "Celebrate":
      return <WauKiteIcon className="w-5 h-5" />;
    case "Give back":
    default:
      return <Sprout className="w-5 h-5" aria-hidden="true" />;
  }
};

export const VisionMissionSection: React.FC = () => {
  const { vision_mission } = contentData;

  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="py-16 sm:py-24 bg-songket-light transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Heading */}
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
            03. Vision & Mission
          </p>
          <h2
            id="vision-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
          >
            What guides our community across Britain
          </h2>
        </div>

        {/* Vision & Mission Two-Column Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35 }}
            className="pasar-card bg-[#0B1033] dark:bg-[#131A4A] text-[#F5F6FA] rounded-2xl border border-transparent dark:border-[#F5C400]/35 p-8 sm:p-10 flex flex-col justify-between gap-5"
          >
            <span className="text-sm font-semibold text-[#F5C400]">
              Our Vision
            </span>
            <p className="font-display text-2xl sm:text-[1.75rem] leading-snug font-medium text-[#F5F6FA]">
              {vision_mission.vision}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="pasar-card bg-white dark:bg-[#131A4A] text-[#0B1033] dark:text-[#F5F6FA] rounded-2xl border border-[#0B1033]/12 dark:border-[#F5C400]/35 p-8 sm:p-10 flex flex-col justify-between gap-5"
          >
            <span className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
              Our Mission
            </span>
            <p className="font-display text-2xl sm:text-[1.75rem] leading-snug font-medium text-[#0B1033] dark:text-[#F5F6FA]">
              {vision_mission.mission}
            </p>
          </motion.div>
        </div>

        {/* 4 Commitments */}
        <div className="space-y-6">
          <h3 className="font-display text-2xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]">
            Our four commitments
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {vision_mission.commitments.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="pasar-card bg-white dark:bg-[#131A4A] rounded-xl border border-[#0B1033]/10 dark:border-[#F5C400]/25 p-6 space-y-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0B1033] dark:bg-[#F5C400] text-[#F5C400] dark:text-[#0B1033] flex items-center justify-center">
                  {getCommitmentIcon(item.title)}
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]">
                    {item.title}
                  </h4>
                  <p className="text-sm sm:text-base text-[#2C3553] dark:text-[#DDE3F4] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3 Core Values: Muhibbah, Gotong-royong, Hormat */}
        <div className="bg-songket-dark text-[#F5F6FA] rounded-2xl border border-transparent dark:border-[#F5C400]/35 p-8 sm:p-10 lg:p-12 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#F5C400]">Core Values</p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
              Three Malay principles at the heart of Rantau UK
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {vision_mission.values.map((val, idx) => (
              <div
                key={val.name}
                className="pt-5 border-t border-[#F5C400]/35 space-y-2"
              >
                <p className="text-xs font-semibold text-[#F5C400] tabular-nums">
                  0{idx + 1}
                </p>
                <h4 className="font-display text-2xl font-semibold text-[#F5F6FA] italic">
                  {val.name}
                </h4>
                <p className="text-sm sm:text-base text-[#DDE3F4] leading-relaxed">
                  {val.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
