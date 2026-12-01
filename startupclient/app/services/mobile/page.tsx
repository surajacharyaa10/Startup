"use client";
import { motion } from "framer-motion";
import {
  FiSmartphone,
  FiWifi,
  FiLayers,
  FiGlobe,
  FiCheckCircle,
  FiCpu,
  FiCommand,
} from "react-icons/fi";
import Link from "next/link";

export default function MobileDevelopment() {
  const features = [
    {
      icon: <FiSmartphone />,
      title: "Native Performance",
      desc: "Apps that feel buttery smooth and leverage the full power of the device hardware.",
    },
    {
      icon: <FiWifi />,
      title: "Offline First",
      desc: "Robust local databases ensure your users can work seamlessly even without internet.",
    },
    {
      icon: <FiLayers />,
      title: "Cross-Platform",
      desc: "Write once, run everywhere. We use React Native and Flutter to cut development time in half.",
    },
    {
      icon: <FiGlobe />,
      title: "Global Scale",
      desc: "Localization, internationalization, and global CDN delivery ready from day one.",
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
              Mobile App Engineering
            </span>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] font-semibold leading-[0.95] tracking-[-0.02em] text-white mb-6">
              Apps Your Users Will
              <span className="block text-[#ff4a36] mt-2">Love to Touch.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#8e8da0] leading-[1.45] max-w-[600px] mx-auto mb-10">
              In a mobile-first world, &quot;good enough&quot; doesn&apos;t cut it. We build
              intuitive, powerful mobile experiences that earn 5-star reviews
              and high retention rates.
            </p>
            <Link href="/book-meeting">
              <button className="btn-coral">Start Your Project</button>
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

      {/* Comparison Section */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-[36px] md:text-[48px] font-semibold text-white mb-5 leading-[1.05]">
                Native vs. Cross-Platform?
              </h2>
              <p className="text-[#8e8da0] text-[16px] mb-8 leading-[1.45]">
                It&apos;s the most common question we get. The answer? It depends on
                your goals. We help you choose the right path.
              </p>

              <div className="space-y-4">
                <div className="bg-[#26253b] p-7 rounded-[20px]">
                  <h4 className="font-display font-semibold text-white text-[20px] mb-2 flex items-center gap-2.5">
                    <FiCommand className="text-[#ff4a36]" /> React Native / Flutter
                  </h4>
                  <p className="text-[#8e8da0] text-[14px] mb-4">
                    Best for: Startups, rapid MVP, sharing code between web
                    &amp; mobile.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-[14px] text-[#c4c4c8]">
                      <FiCheckCircle className="mr-2.5 text-[#ff4a36]" /> Single
                      codebase for iOS &amp; Android
                    </li>
                    <li className="flex items-center text-[14px] text-[#c4c4c8]">
                      <FiCheckCircle className="mr-2.5 text-[#ff4a36]" /> Faster
                      time to market
                    </li>
                  </ul>
                </div>

                <div className="bg-[#26253b] p-7 rounded-[20px]">
                  <h4 className="font-display font-semibold text-white text-[20px] mb-2 flex items-center gap-2.5">
                    <FiCpu className="text-white" /> Native (Swift / Kotlin)
                  </h4>
                  <p className="text-[#8e8da0] text-[14px] mb-4">
                    Best for: High-performance games, AR/VR, heavy hardware
                    integration.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-[14px] text-[#c4c4c8]">
                      <FiCheckCircle className="mr-2.5 text-[#ff4a36]" /> Maximum
                      performance
                    </li>
                    <li className="flex items-center text-[14px] text-[#c4c4c8]">
                      <FiCheckCircle className="mr-2.5 text-[#ff4a36]" /> Full
                      access to latest OS features
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative h-[520px] bg-[#000000] rounded-[38px] p-6 overflow-hidden shadow-[0_10px_15px_rgba(0,0,0,0.25)]">
              <div className="w-28 h-5 bg-[#181824] rounded-[100px] mx-auto mb-8" />
              <div className="space-y-5">
                <div className="h-36 bg-[#26253b] rounded-[20px] p-5 flex flex-col justify-between">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff4a36]" />
                  <div className="space-y-2">
                    <div className="h-3 w-2/3 bg-[#181824] rounded-full" />
                    <div className="h-2.5 w-1/2 bg-[#181824] rounded-full" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-28 bg-[#26253b] rounded-[20px]" />
                  <div className="h-28 bg-[#26253b] rounded-[20px]" />
                </div>
                <div className="h-20 bg-[#181824] rounded-[20px]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[#26253b] p-12 md:p-16">
          <h2 className="font-display text-[36px] md:text-[54px] font-semibold text-white mb-8">
            Have an <span className="text-[#ff4a36]">app idea?</span>
          </h2>
          <Link href="/book-meeting">
            <button className="btn-coral">Let&apos;s Build It</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
