"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiTarget, FiTrendingUp, FiCheck } from "react-icons/fi";
import API_URL from "@/app/api/url";

export default function About() {
  const [data, setData] = useState<{
    vision?: string;
    mission?: string;
    coreValues?: {
      icon: string;
      title: string;
      desc: string;
      bg: string;
    }[];
    whatWeOffer?: {
      section: string;
      items: { title: string; icon?: string }[];
    }[];
  } | null>(null);

  const normalizeBSON = (value: any): any => {
    if (value === null || typeof value !== "object") return value;
    const keys = Object.keys(value);
    if (keys.length === 1) {
      const k = keys[0];
      if (k === "$numberInt" || k === "$numberLong") return Number(value[k]);
      if (k === "$oid") return String(value[k]);
      if (k === "$date") {
        const dv = value[k];
        if (dv && typeof dv === "object" && dv.$numberLong)
          return new Date(Number(dv.$numberLong)).toISOString();
        return new Date(String(dv)).toISOString();
      }
    }
    if (Array.isArray(value)) return value.map(normalizeBSON);
    const out: any = {};
    for (const [k, v] of Object.entries(value)) out[k] = normalizeBSON(v);
    return out;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/about`);
        const result = await res.json();
        let aboutObj = result?.success && result.data ? result.data : result;
        if (Array.isArray(aboutObj) && aboutObj.length > 0)
          aboutObj = aboutObj[0];

        if (aboutObj) {
          setData(normalizeBSON(aboutObj));
        }
      } catch (err) {
        console.error("Failed to fetch About data:", err);
      }
    };
    fetchData();
  }, []);

  const safeCoreValues = data?.coreValues ?? [];
  const safeOffers = data?.whatWeOffer ?? [];

  const servicesSection = safeOffers.find((s) =>
    s.section.toLowerCase().includes("service")
  ) ?? { section: "Services-Based Solutions", items: [] };

  const productsSection = safeOffers.find((s) =>
    s.section.toLowerCase().includes("product")
  ) ?? { section: "Product-Based Solutions", items: [] };

  return (
    <section className="w-full bg-[#181824] py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-[800px] mx-auto"
        >
          <span className="pill-tag inline-block mb-5">Who We Are</span>
          <h2 className="font-display text-[40px] md:text-[60px] font-semibold leading-[1.02] tracking-[-0.02em] text-white mb-6">
            About Eagle Infotech
          </h2>

          <p className="text-[16px] md:text-[18px] text-[#8e8da0] leading-[1.4] tracking-[-0.02em]">
            {data
              ? "We deliver innovative services and cutting-edge products that empower organizations through intelligent automation, scalable solutions, and future-ready digital ecosystems."
              : "Empowering organizations through intelligent automation, scalable solutions, and future-ready digital ecosystems."}
          </p>
        </motion.div>

        {/* Vision & Mission */}
        {data && (
          <div className="mt-16 grid md:grid-cols-2 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[20px] bg-[#26253b] p-8 md:p-10"
            >
              <div className="w-12 h-12 rounded-[14px] bg-[#181824] flex items-center justify-center mb-6">
                <FiTarget className="w-5 h-5 text-[#ff4a36]" />
              </div>
              <h3 className="font-display text-[28px] font-semibold text-white tracking-[-0.02em] mb-3">
                Our Vision
              </h3>
              <p className="text-[#8e8da0] text-[16px] leading-[1.45] tracking-[-0.01em]">
                {data.vision}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-[20px] bg-[#26253b] p-8 md:p-10"
            >
              <div className="w-12 h-12 rounded-[14px] bg-[#181824] flex items-center justify-center mb-6">
                <FiTrendingUp className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display text-[28px] font-semibold text-white tracking-[-0.02em] mb-3">
                Our Mission
              </h3>
              <p className="text-[#8e8da0] text-[16px] leading-[1.45] tracking-[-0.01em]">
                {data.mission}
              </p>
            </motion.div>
          </div>
        )}

        {/* Core Values */}
        {data && safeCoreValues.length > 0 && (
          <div className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h3 className="font-display text-[34px] md:text-[48px] font-semibold text-white tracking-[-0.02em] mb-3">
                Our Core Values
              </h3>
              <p className="text-[#8e8da0] text-[16px] tracking-[-0.01em]">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {safeCoreValues.map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="rounded-[20px] bg-[#26253b] p-7 text-center transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 mx-auto mb-5 rounded-[14px] bg-[#181824] flex items-center justify-center text-2xl">
                    {value.icon}
                  </div>
                  <h4 className="font-display text-[22px] font-semibold text-white tracking-[-0.02em] mb-2">
                    {value.title}
                  </h4>
                  <p className="text-[15px] text-[#8e8da0] leading-[1.45] tracking-[-0.01em]">
                    {value.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* What We Offer */}
        {safeOffers.length > 0 && (
          <div className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h3 className="font-display text-[34px] md:text-[48px] font-semibold text-white tracking-[-0.02em] mb-3">
                What We Offer
              </h3>
              <p className="text-[#8e8da0] text-[16px] tracking-[-0.01em]">
                Comprehensive solutions tailored to your needs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5">
              {servicesSection && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="rounded-[20px] bg-[#26253b] p-8 md:p-10"
                >
                  <span className="pill-tag bg-[#181824] inline-block mb-4">
                    Services
                  </span>
                  <h4 className="font-display text-[28px] font-semibold text-white tracking-[-0.02em] mb-3">
                    {servicesSection.section}
                  </h4>
                  <p className="text-[#8e8da0] text-[16px] mb-6 leading-[1.45]">
                    Custom-tailored services designed to meet your unique business
                    requirements.
                  </p>
                  <ul className="divide-y divide-[#181824]">
                    {servicesSection.items.map((item: any, i: number) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 py-3 text-[#c4c4c8] text-[15px]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#181824] flex items-center justify-center text-[#ff4a36] shrink-0">
                          <FiCheck className="w-3 h-3" />
                        </span>
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {productsSection && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="rounded-[20px] bg-[#26253b] p-8 md:p-10"
                >
                  <span className="pill-tag bg-[#181824] inline-block mb-4">
                    Products
                  </span>
                  <h4 className="font-display text-[28px] font-semibold text-white tracking-[-0.02em] mb-3">
                    {productsSection.section}
                  </h4>
                  <p className="text-[#8e8da0] text-[16px] mb-6 leading-[1.45]">
                    Ready-to-deploy products and platforms that scale with your
                    business growth.
                  </p>
                  <ul className="divide-y divide-[#181824]">
                    {productsSection.items.map((item: any, i: number) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 py-3 text-[#c4c4c8] text-[15px]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#181824] flex items-center justify-center text-[#ff4a36] shrink-0">
                          <FiCheck className="w-3 h-3" />
                        </span>
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
