"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What services does Eagle Infotech offer?",
      answer:
        "We offer both service-based and product-based solutions including custom software development, cloud solutions, digital transformation, SaaS platforms, mobile & web applications, and AI automation tools.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary based on complexity and scope. A typical MVP can be delivered in 8-12 weeks, while enterprise solutions may take 3-6 months. We provide detailed timelines during the discovery phase.",
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer:
        "Yes! We offer comprehensive support packages including 24/7 monitoring, regular updates, bug fixes, and feature enhancements to ensure your solution continues to perform optimally.",
    },
    {
      question: "What technologies do you specialize in?",
      answer:
        "We specialize in modern tech stacks including React, Next.js, Node.js, Python, AWS, Azure, Docker, Kubernetes, and various AI/ML frameworks. We choose the best technology for your specific needs.",
    },
    {
      question: "How do you ensure project quality?",
      answer:
        "We follow industry best practices including code reviews, automated testing, CI/CD pipelines, and agile methodologies. Every project undergoes rigorous quality assurance before deployment.",
    },
  ];

  return (
    <section className="py-20 bg-[#181824]">
      <div className="max-w-[900px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="pill-tag inline-block mb-4">FAQ</span>
          <h2 className="font-display text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#8e8da0] tracking-[-0.01em]">
            Got questions? We&apos;ve got answers.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[20px] bg-[#26253b] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-7 py-5 flex items-center justify-between text-left gap-4"
                >
                  <span className="font-display text-[18px] font-semibold text-white tracking-[-0.02em]">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 rounded-[100px] bg-[#181824] flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <FiMinus className="w-4 h-4 text-[#ff4a36]" />
                    ) : (
                      <FiPlus className="w-4 h-4 text-[#8e8da0]" />
                    )}
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-7 pb-6 text-[15px] text-[#8e8da0] leading-[1.5] tracking-[-0.01em]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
