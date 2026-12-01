"use client";
import { motion } from "framer-motion";
import { FiDollarSign, FiCheck, FiStar, FiTrendingUp } from "react-icons/fi";
import { useState, useEffect } from "react";
import Link from "next/link";
import { getInvolvedApi } from "@/app/api/getInvolved";

export default function Sponsor() {
  const [sponsorshipTiers, setSponsorshipTiers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTiers = async () => {
      try {
        const data = await getInvolvedApi.getOptions("sponsor");
        setSponsorshipTiers(
          data.map((item) => ({
            name: item.title,
            price: item.description.split(" - ")[0] || "$5,000",
            period: "/year",
            features: item.benefits,
            popular: item.featured,
          }))
        );
      } catch (error) {
        console.error("Failed to fetch sponsorship tiers", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTiers();
  }, []);

  const impactAreas = [
    {
      icon: <FiTrendingUp className="w-6 h-6" />,
      title: "Education Programs",
      description:
        "Fund scholarships and training programs for aspiring developers",
      impact: "500+ students annually",
    },
    {
      icon: <FiStar className="w-6 h-6" />,
      title: "Community Events",
      description: "Support workshops, hackathons, and tech conferences",
      impact: "50+ events per year",
    },
    {
      icon: <FiDollarSign className="w-6 h-6" />,
      title: "Open Source",
      description: "Contribute to open-source projects and tools",
      impact: "100+ projects supported",
    },
  ];

  const currentSponsors = [
    { name: "TechCorp", logo: "TC", tier: "Platinum" },
    { name: "InnovateLabs", logo: "IL", tier: "Gold" },
    { name: "CloudSystems", logo: "CS", tier: "Gold" },
    { name: "DataFlow", logo: "DF", tier: "Silver" },
    { name: "CodeBase", logo: "CB", tier: "Silver" },
    { name: "DevTools", logo: "DT", tier: "Bronze" },
  ];

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-16"
        >
          <span className="pill-tag inline-block mb-5">Sponsorship</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Become a <span className="text-[#ff4a36]">Sponsor</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Partner with us to empower the next generation of tech innovators
            and make a lasting impact on the community.
          </p>
        </motion.div>

        {/* Impact Areas */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-[30px] font-semibold text-white text-center mb-10">
            Your Impact
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {impactAreas.map((area, index) => (
              <div
                key={index}
                className="bg-[#26253b] rounded-[20px] p-8 text-center"
              >
                <div className="w-12 h-12 bg-[#181824] rounded-[14px] flex items-center justify-center text-[#ff4a36] mx-auto mb-5">
                  {area.icon}
                </div>
                <h3 className="font-display text-[20px] font-semibold text-white mb-2">
                  {area.title}
                </h3>
                <p className="text-[#8e8da0] text-[14px] mb-4 leading-[1.45]">
                  {area.description}
                </p>
                <p className="text-white text-[13px] font-medium">
                  {area.impact}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sponsorship Tiers */}
        <div className="mb-16">
          <h2 className="font-display text-[30px] font-semibold text-white text-center mb-10">
            Sponsorship Tiers
          </h2>
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-80 rounded-[20px] bg-[#26253b] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {sponsorshipTiers.map((tier, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="bg-[#26253b] rounded-[20px] p-7 flex flex-col justify-between"
                >
                  <div>
                    {tier.popular && (
                      <div className="text-center mb-4">
                        <span className="px-3 py-1 bg-[#ff4a36] text-white text-[12px] font-medium rounded-[100px]">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-6">
                      <h3 className="font-display text-[22px] font-semibold text-white mb-2">
                        {tier.name}
                      </h3>
                      <div className="flex items-baseline justify-center">
                        <span className="font-accent-numeral text-[48px] text-white">
                          {tier.price}
                        </span>
                        <span className="text-[#8e8da0] text-[13px] ml-1.5">
                          {tier.period}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-7">
                      {tier.features.map((feature: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[#c4c4c8] text-[14px]"
                        >
                          <FiCheck className="text-[#ff4a36] shrink-0 mt-1" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={`w-full px-6 py-3 rounded-[100px] text-[14px] font-medium transition-all ${
                      tier.popular
                        ? "bg-[#ff4a36] text-white hover:opacity-90"
                        : "bg-[#181824] text-white hover:bg-[#1e1e2e]"
                    }`}
                  >
                    Choose {tier.name}
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Current Sponsors */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-[30px] font-semibold text-white text-center mb-10">
            Our Sponsors
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {currentSponsors.map((sponsor, index) => (
              <div
                key={index}
                className="bg-[#26253b] rounded-[20px] p-6 text-center"
              >
                <div className="w-12 h-12 bg-[#181824] rounded-[14px] flex items-center justify-center text-white font-semibold text-[16px] mx-auto mb-3">
                  {sponsor.logo}
                </div>
                <h4 className="text-white text-[14px] font-medium mb-0.5">
                  {sponsor.name}
                </h4>
                <p className="text-[#8e8da0] text-[12px]">{sponsor.tier}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Custom Sponsorship */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#26253b] rounded-[20px] p-12 text-center"
        >
          <h2 className="font-display text-[32px] font-semibold text-white mb-4">
            Need a Custom Package?
          </h2>
          <p className="text-[#8e8da0] text-[16px] mb-8 max-w-2xl mx-auto">
            We can create a tailored sponsorship package that aligns with your
            company&apos;s goals and budget.
          </p>
          <Link href="/contact">
            <button className="btn-coral">Contact Us</button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
