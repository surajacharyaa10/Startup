"use client";
import { motion } from "framer-motion";

export default function CaseStudies() {
  const caseStudies = [
    {
      title: "E-Commerce Platform Transformation",
      client: "RetailCo",
      industry: "Retail",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
      results: [
        { label: "Revenue Increase", value: "+150%" },
        { label: "User Growth", value: "+200K" },
        { label: "Load Time", value: "-60%" },
      ],
      description:
        "Complete platform redesign and migration to modern cloud infrastructure, resulting in significant performance improvements and revenue growth.",
    },
    {
      title: "Healthcare Data Analytics Platform",
      client: "MedTech Solutions",
      industry: "Healthcare",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
      results: [
        { label: "Data Processing", value: "10x Faster" },
        { label: "Cost Savings", value: "$2M/year" },
        { label: "Accuracy", value: "99.9%" },
      ],
      description:
        "Built a scalable analytics platform processing millions of healthcare records with real-time insights and compliance.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-16"
        >
          <span className="pill-tag inline-block mb-5">Impact</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Case <span className="text-[#ff4a36]">Studies</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Real results from real clients. See how we&apos;ve helped businesses
            transform and grow.
          </p>
        </motion.div>

        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#26253b] rounded-[20px] overflow-hidden"
            >
              <div className="grid md:grid-cols-2">
                <div className="bg-[#000000]">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <span className="px-3 py-1 bg-[#181824] text-[#ff4a36] text-[12px] font-medium rounded-[100px]">
                      {study.industry}
                    </span>
                    <h2 className="font-display text-[28px] md:text-[32px] font-semibold text-white mt-4 mb-3 leading-[1.1]">
                      {study.title}
                    </h2>
                    <p className="text-[#8e8da0] text-[15px] leading-[1.5] mb-8">
                      {study.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {study.results.map((result, i) => (
                      <div
                        key={i}
                        className="bg-[#181824] rounded-[14px] p-4 text-center"
                      >
                        <div className="font-display text-[20px] font-semibold text-white">
                          {result.value}
                        </div>
                        <div className="text-[#8e8da0] text-[12px] mt-1">
                          {result.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
