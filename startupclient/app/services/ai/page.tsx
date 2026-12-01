"use client";
import { motion } from "framer-motion";
import {
  FiCpu,
  FiEye,
  FiMessageSquare,
  FiTrendingUp,
  FiGitBranch,
  FiDatabase,
} from "react-icons/fi";
import Link from "next/link";

export default function AISolutions() {
  const features = [
    {
      icon: <FiTrendingUp />,
      title: "Predictive Analytics",
      desc: "Forecast trends, demand, and user behavior with high accuracy using historical data.",
    },
    {
      icon: <FiMessageSquare />,
      title: "NLP & Chatbots",
      desc: "Intelligent conversational agents that understand context, sentiment, and intent.",
    },
    {
      icon: <FiEye />,
      title: "Computer Vision",
      desc: "Automate visual inspections, facial recognition, and object detection workflows.",
    },
    {
      icon: <FiGitBranch />,
      title: "Custom Models",
      desc: "We don't just use APIs. We train and fine-tune models specifically for your unique dataset.",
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
              Artificial Intelligence
            </span>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] font-semibold leading-[0.95] tracking-[-0.02em] text-white mb-6">
              Turn Data Into
              <span className="block text-[#ff4a36] mt-2">Superpowers.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#8e8da0] leading-[1.45] max-w-[600px] mx-auto mb-10">
              AI isn&apos;t just a buzzword—it&apos;s a competitive advantage. We help you
              harness the power of machine learning to automate the mundane and
              discover the impossible.
            </p>
            <Link href="/book-meeting">
              <button className="btn-coral">Explore AI Solutions</button>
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

      {/* Use Cases */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display text-[36px] md:text-[48px] font-semibold text-white mb-12 text-center">
            Real World Applications
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-8 bg-[#26253b] rounded-[20px]">
              <div className="w-11 h-11 rounded-[12px] bg-[#181824] flex items-center justify-center text-white mb-5">
                <FiCpu size={20} />
              </div>
              <h3 className="font-display text-[22px] font-semibold text-white mb-3">
                Automated Support
              </h3>
              <p className="text-[#8e8da0] text-[15px] mb-6 leading-[1.45]">
                Reduce support ticket volume by 60% with AI agents that can
                resolve common queries instantly and accurately.
              </p>
              <div className="text-[#ff4a36] text-[13px] font-medium">
                Result: 24/7 Availability
              </div>
            </div>

            <div className="p-8 bg-[#26253b] rounded-[20px]">
              <div className="w-11 h-11 rounded-[12px] bg-[#181824] flex items-center justify-center text-white mb-5">
                <FiDatabase size={20} />
              </div>
              <h3 className="font-display text-[22px] font-semibold text-white mb-3">
                Fraud Detection
              </h3>
              <p className="text-[#8e8da0] text-[15px] mb-6 leading-[1.45]">
                Analyze transaction patterns in real-time to flag and block
                suspicious activity before it causes damage.
              </p>
              <div className="text-[#ff4a36] text-[13px] font-medium">
                Result: 99.9% Accuracy
              </div>
            </div>

            <div className="p-8 bg-[#26253b] rounded-[20px]">
              <div className="w-11 h-11 rounded-[12px] bg-[#181824] flex items-center justify-center text-white mb-5">
                <FiTrendingUp size={20} />
              </div>
              <h3 className="font-display text-[22px] font-semibold text-white mb-3">
                Demand Forecasting
              </h3>
              <p className="text-[#8e8da0] text-[15px] mb-6 leading-[1.45]">
                Optimize inventory and resource allocation by predicting future
                demand based on seasonality and trends.
              </p>
              <div className="text-[#ff4a36] text-[13px] font-medium">
                Result: 30% Cost Reduction
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[#26253b] p-12 md:p-16">
          <h2 className="font-display text-[36px] md:text-[54px] font-semibold text-white mb-8">
            Ready to <span className="text-[#ff4a36]">innovate?</span>
          </h2>
          <Link href="/book-meeting">
            <button className="btn-coral">Consult with AI Experts</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
