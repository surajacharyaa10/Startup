"use client";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiSearch,
  FiMap,
  FiShield,
  FiBriefcase,
  FiTarget,
  FiCheck,
  FiX,
} from "react-icons/fi";
import Link from "next/link";

export default function Consulting() {
  const features = [
    {
      icon: <FiSearch />,
      title: "Tech Audits",
      desc: "A comprehensive review of your current stack, code quality, and security posture to identify risks and opportunities.",
    },
    {
      icon: <FiMap />,
      title: "Roadmapping",
      desc: "Strategic planning to align your technology initiatives with your long-term business goals.",
    },
    {
      icon: <FiTrendingUp />,
      title: "Digital Transformation",
      desc: "Modernizing legacy systems and processes to improve efficiency and agility.",
    },
    {
      icon: <FiShield />,
      title: "Compliance & Security",
      desc: "Ensuring your systems meet industry standards (GDPR, HIPAA, SOC2) and are protected against threats.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#181824] text-[#8e8da0]">
      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-[820px] mx-auto text-center"
          >
            <span className="pill-tag inline-block mb-6">
              Strategic IT Consulting
            </span>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] font-semibold leading-[0.95] tracking-[-0.02em] text-white mb-6">
              Clarity in a
              <span className="block text-[#ff4a36] mt-2">Complex World.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#8e8da0] leading-[1.45] max-w-[600px] mx-auto mb-10">
              Technology moves fast. We help you navigate the noise, make
              informed decisions, and build a strategy that future-proofs your
              business.
            </p>
            <Link href="/book-meeting">
              <button className="btn-coral">Get Strategic Advice</button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[20px] bg-[#26253b] p-7"
              >
                <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center text-[#ff4a36] mb-5 text-xl">
                  {feature.icon}
                </div>
                <h3 className="font-display text-[20px] font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#8e8da0] leading-[1.45] text-[14px]">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-8 md:p-10 bg-[#26253b] rounded-[20px]">
              <h3 className="font-display text-[24px] font-semibold text-white mb-6 flex items-center gap-3">
                <FiBriefcase className="text-[#8e8da0]" /> Common Challenges
              </h3>
              <ul className="space-y-4 text-[#8e8da0] text-[15px]">
                <li className="flex items-center gap-3">
                  <FiX className="text-[#8e8da0] shrink-0" />
                  <span>Legacy systems slowing down innovation</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiX className="text-[#8e8da0] shrink-0" />
                  <span>Unclear technical direction</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiX className="text-[#8e8da0] shrink-0" />
                  <span>Security vulnerabilities and compliance risks</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiX className="text-[#8e8da0] shrink-0" />
                  <span>Difficulty scaling infrastructure</span>
                </li>
              </ul>
            </div>

            <div className="p-8 md:p-10 bg-[#26253b] rounded-[20px]">
              <h3 className="font-display text-[24px] font-semibold text-white mb-6 flex items-center gap-3">
                <FiTarget className="text-[#ff4a36]" /> Our Solutions
              </h3>
              <ul className="space-y-4 text-[#c4c4c8] text-[15px]">
                <li className="flex items-center gap-3">
                  <FiCheck className="text-[#ff4a36] shrink-0" />
                  <span>Modernization roadmaps &amp; cloud migration</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="text-[#ff4a36] shrink-0" />
                  <span>CTO-as-a-Service &amp; architectural guidance</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="text-[#ff4a36] shrink-0" />
                  <span>Comprehensive security audits &amp; hardening</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="text-[#ff4a36] shrink-0" />
                  <span>Scalable, cost-effective infrastructure design</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[#26253b] p-12 md:p-16">
          <h2 className="font-display text-[36px] md:text-[54px] font-semibold text-white mb-8">
            Need a technical{" "}
            <span className="text-[#ff4a36]">partner?</span>
          </h2>
          <Link href="/book-meeting">
            <button className="btn-coral">Speak with a Consultant</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
