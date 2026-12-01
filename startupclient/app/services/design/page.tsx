"use client";
import { motion } from "framer-motion";
import {
  FiLayout,
  FiPenTool,
  FiUsers,
  FiGrid,
  FiFigma,
  FiLayers,
} from "react-icons/fi";
import Link from "next/link";

export default function ProductDesign() {
  const features = [
    {
      icon: <FiUsers />,
      title: "User Research",
      desc: "We don't guess. We interview, test, and validate assumptions with real users to ensure we're solving the right problems.",
    },
    {
      icon: <FiLayout />,
      title: "Wireframing",
      desc: "Low-fidelity blueprints that let us iterate on structure and flow rapidly before committing to pixels.",
    },
    {
      icon: <FiPenTool />,
      title: "Visual Design",
      desc: "Stunning, pixel-perfect interfaces that align with your brand and delight your users.",
    },
    {
      icon: <FiGrid />,
      title: "Design Systems",
      desc: "Scalable component libraries that ensure consistency and speed up development across your entire product suite.",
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
              Product Design (UI/UX)
            </span>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] font-semibold leading-[0.95] tracking-[-0.02em] text-white mb-6">
              Design That Works
              <span className="block text-[#ff4a36] mt-2">
                As Good As It Looks.
              </span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#8e8da0] leading-[1.45] max-w-[600px] mx-auto mb-10">
              Great design isn&apos;t just about aesthetics; it&apos;s about how it works.
              We craft intuitive, accessible, and beautiful experiences that
              drive engagement and retention.
            </p>
            <Link href="/book-meeting">
              <button className="btn-coral">Start Designing</button>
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

      {/* Tools Section */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-display text-[36px] md:text-[48px] font-semibold text-white mb-12">
            Our Design Toolkit
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-[780px] mx-auto">
            {[
              { icon: <FiFigma size={32} />, label: "Figma" },
              { icon: <FiLayers size={32} />, label: "Adobe CC" },
              { icon: <FiLayout size={32} />, label: "Sketch" },
              { icon: <FiPenTool size={32} />, label: "Principle" },
            ].map((tool) => (
              <div
                key={tool.label}
                className="rounded-[20px] bg-[#26253b] p-7 flex flex-col items-center gap-3 text-white"
              >
                <span className="text-[#8e8da0]">{tool.icon}</span>
                <span className="text-[14px] font-medium">{tool.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[#26253b] p-12 md:p-16">
          <h2 className="font-display text-[36px] md:text-[54px] font-semibold text-white mb-8">
            Let&apos;s create something{" "}
            <span className="text-[#ff4a36]">beautiful.</span>
          </h2>
          <Link href="/book-meeting">
            <button className="btn-coral">Book a Design Review</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
