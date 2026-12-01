"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { servicesData, whyChooseUs } from "./data";
import { FiArrowRight } from "react-icons/fi";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#181824] text-[#8e8da0]">
      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-[780px] mx-auto"
          >
            <span className="pill-tag inline-block mb-5">What We Do</span>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-6">
              Our <span className="text-[#ff4a36]">Expertise</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#8e8da0] leading-[1.45] tracking-[-0.01em]">
              We deliver comprehensive digital solutions that transform
              businesses. From concept to code, we are your partners in
              innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {servicesData.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group rounded-[20px] bg-[#26253b] p-8 transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-[#181824] rounded-[14px] flex items-center justify-center text-[#ff4a36] mb-6">
                    <service.icon size={22} />
                  </div>

                  <h3 className="font-display text-[24px] font-semibold mb-3 text-white tracking-[-0.02em]">
                    {service.title}
                  </h3>

                  <p className="text-[#8e8da0] text-[15px] mb-6 leading-[1.45]">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-[14px] text-[#8e8da0]"
                      >
                        <span className="w-1.5 h-1.5 bg-[#ff4a36] rounded-full mr-3 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.link}
                  className="inline-flex items-center text-white text-[14px] font-medium hover:text-[#ff4a36] transition-colors group/link"
                >
                  <span>Learn more</span>
                  <FiArrowRight className="ml-2 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14 max-w-[680px] mx-auto">
            <h2 className="font-display text-[36px] md:text-[48px] font-semibold text-white tracking-[-0.02em] mb-4">
              Why Partner With Us?
            </h2>
            <p className="text-[#8e8da0] text-[16px]">
              We bring more than just technical skills to the table. We bring a
              partnership mindset.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-[20px] bg-[#26253b] p-8 text-center"
              >
                <div className="w-14 h-14 bg-[#181824] rounded-[14px] flex items-center justify-center text-[#ff4a36] mx-auto mb-6">
                  <item.icon size={24} />
                </div>
                <h3 className="font-display text-[22px] font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-[#8e8da0] text-[15px] leading-[1.45]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[#26253b] p-12 md:p-16">
          <h2 className="font-display text-[38px] md:text-[56px] font-semibold mb-5 text-white leading-[1.02] tracking-[-0.02em]">
            Ready to Build Something{" "}
            <span className="text-[#ff4a36]">Amazing?</span>
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#8e8da0] mb-9 max-w-xl mx-auto">
            Let&apos;s turn your vision into reality. Schedule a consultation with our
            experts today.
          </p>
          <Link href="/book-meeting">
            <button className="btn-coral">Start Your Project</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
