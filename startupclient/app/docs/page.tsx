"use client";
import { motion } from "framer-motion";
import {
  FiBook,
  FiCode,
  FiSearch,
  FiDownload,
  FiExternalLink,
} from "react-icons/fi";
import { useState } from "react";

export default function Documentation() {
  const [searchQuery, setSearchQuery] = useState("");

  const docCategories = [
    {
      title: "Getting Started",
      icon: <FiBook className="w-5 h-5" />,
      docs: [
        { name: "Quick Start Guide", pages: 5, updated: "2 days ago" },
        { name: "Installation", pages: 8, updated: "1 week ago" },
        { name: "Configuration", pages: 12, updated: "3 days ago" },
        { name: "First Project", pages: 10, updated: "5 days ago" },
      ],
    },
    {
      title: "API Reference",
      icon: <FiCode className="w-5 h-5" />,
      docs: [
        { name: "REST API", pages: 45, updated: "1 day ago" },
        { name: "GraphQL API", pages: 32, updated: "4 days ago" },
        { name: "WebSocket API", pages: 18, updated: "1 week ago" },
        { name: "Authentication", pages: 25, updated: "2 days ago" },
      ],
    },
    {
      title: "Guides & Tutorials",
      icon: <FiBook className="w-5 h-5" />,
      docs: [
        { name: "Best Practices", pages: 28, updated: "3 days ago" },
        { name: "Performance Optimization", pages: 22, updated: "1 week ago" },
        { name: "Security Guidelines", pages: 35, updated: "2 days ago" },
        { name: "Deployment Guide", pages: 40, updated: "5 days ago" },
      ],
    },
    {
      title: "Advanced Topics",
      icon: <FiCode className="w-5 h-5" />,
      docs: [
        {
          name: "Microservices Architecture",
          pages: 50,
          updated: "1 week ago",
        },
        { name: "Scaling Strategies", pages: 38, updated: "4 days ago" },
        { name: "Monitoring & Logging", pages: 30, updated: "3 days ago" },
        { name: "CI/CD Pipeline", pages: 42, updated: "6 days ago" },
      ],
    },
  ];

  const popularDocs = [
    {
      title: "API Authentication Guide",
      description: "Complete guide to implementing secure authentication",
      views: "12.5K",
      rating: 4.9,
    },
    {
      title: "Database Integration",
      description: "Connect and manage databases efficiently",
      views: "9.8K",
      rating: 4.8,
    },
    {
      title: "Deployment Checklist",
      description: "Essential steps before going to production",
      views: "15.2K",
      rating: 4.9,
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
          <span className="pill-tag inline-block mb-5">Resources</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Technical <span className="text-[#ff4a36]">Documentation</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45] mb-8">
            Comprehensive technical documentation for all our products and
            services
          </p>

          <div className="max-w-xl mx-auto relative">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-[#696f81] w-4 h-4" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-5 py-3.5 bg-[#26253b] rounded-[100px] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
            />
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {[
            { label: "Total Pages", value: "500+" },
            { label: "API Endpoints", value: "150+" },
            { label: "Code Examples", value: "1000+" },
            { label: "Monthly Views", value: "50K+" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-[#26253b] rounded-[20px] p-6 text-center"
            >
              <div className="font-accent-numeral text-[48px] text-white mb-1">
                {stat.value}
              </div>
              <div className="text-[#8e8da0] text-[13px]">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Popular Docs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-[30px] font-semibold text-white mb-6">
            Most Popular
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {popularDocs.map((doc, index) => (
              <div key={index} className="bg-[#26253b] rounded-[20px] p-7">
                <h3 className="font-display text-[20px] font-semibold text-white mb-2">
                  {doc.title}
                </h3>
                <p className="text-[#8e8da0] text-[14px] mb-5 leading-[1.45]">
                  {doc.description}
                </p>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#696f81]">{doc.views} views</span>
                  <span className="text-[#ff4a36] font-medium">
                    ★ {doc.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Documentation Categories */}
        <div className="grid md:grid-cols-2 gap-5">
          {docCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-[#26253b] rounded-[20px] p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-11 h-11 bg-[#181824] rounded-[12px] flex items-center justify-center text-[#ff4a36]">
                  {category.icon}
                </div>
                <h2 className="font-display text-[22px] font-semibold text-white">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-2.5">
                {category.docs
                  .filter((d) =>
                    !searchQuery
                      ? true
                      : d.name
                          .toLowerCase()
                          .includes(searchQuery.toLowerCase())
                  )
                  .map((doc, docIndex) => (
                    <div
                      key={docIndex}
                      className="flex items-center justify-between p-4 bg-[#181824] rounded-[14px] hover:bg-[#1e1e2e] transition-colors group/doc cursor-pointer"
                    >
                      <div className="flex-1">
                        <h3 className="text-white text-[15px] font-medium mb-1 group-hover/doc:text-[#ff4a36] transition-colors">
                          {doc.name}
                        </h3>
                        <div className="flex items-center gap-4 text-[12px] text-[#696f81]">
                          <span>{doc.pages} pages</span>
                          <span>Updated {doc.updated}</span>
                        </div>
                      </div>
                      <FiExternalLink className="text-[#8e8da0] group-hover/doc:text-[#ff4a36] transition-colors" />
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#26253b] rounded-[20px] p-12 text-center"
        >
          <h2 className="font-display text-[32px] font-semibold text-white mb-4">
            Download Complete Documentation
          </h2>
          <p className="text-[#8e8da0] text-[16px] mb-8 max-w-2xl mx-auto">
            Get offline access to all our documentation in PDF format
          </p>
          <button type="button" className="btn-coral inline-flex items-center gap-2">
            <FiDownload />
            <span>Download PDF (25 MB)</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
