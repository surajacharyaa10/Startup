"use client";
import { motion } from "framer-motion";
import {
  FiZap,
  FiShield,
  FiTrendingUp,
  FiLayout,
  FiServer,
  FiDatabase,
  FiCheckCircle,
} from "react-icons/fi";
import Link from "next/link";

export default function WebDevelopment() {
  const features = [
    {
      icon: <FiLayout />,
      title: "Responsive & Adaptive",
      desc: "Interfaces that flow naturally across every device size, from 4K monitors to the smallest phones.",
    },
    {
      icon: <FiZap />,
      title: "Performance First",
      desc: "Sub-second load times and 60fps animations. We optimize every byte for speed.",
    },
    {
      icon: <FiShield />,
      title: "Fortress Security",
      desc: "Bank-grade encryption, secure headers, and regular penetration testing baked in.",
    },
    {
      icon: <FiTrendingUp />,
      title: "SEO Native",
      desc: "Built with semantic HTML and server-side rendering to dominate search rankings.",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Strategy",
      desc: "We dive deep into your business goals, user needs, and market landscape to build a roadmap for success.",
    },
    {
      step: "02",
      title: "UX/UI Design",
      desc: "Crafting intuitive user journeys and stunning visuals that align with your brand identity.",
    },
    {
      step: "03",
      title: "Agile Development",
      desc: "Iterative coding sprints with regular demos, ensuring you're always in the loop.",
    },
    {
      step: "04",
      title: "Launch & Scale",
      desc: "Seamless deployment to global CDNs, followed by monitoring and continuous improvement.",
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
              Web Application Development
            </span>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] font-semibold leading-[0.95] tracking-[-0.02em] text-white mb-6">
              We Build The Web&apos;s
              <span className="block text-[#ff4a36] mt-2">Next Big Thing.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#8e8da0] leading-[1.45] max-w-[600px] mx-auto mb-10">
              Forget cookie-cutter templates. We engineer bespoke web
              applications that are fast, secure, and designed to convert
              visitors into loyal users.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/book-meeting">
                <button className="btn-coral">Start Your Project</button>
              </Link>
              <Link href="/projects/graduated">
                <button className="btn-plum">View Our Work</button>
              </Link>
            </div>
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

      {/* Tech Stack */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-[36px] md:text-[48px] font-semibold text-white mb-5 leading-[1.05]">
                Our Technology Stack
              </h2>
              <p className="text-[#8e8da0] text-[16px] mb-8 leading-[1.45]">
                We don&apos;t chase trends blindly. We choose battle-tested
                technologies that offer the best balance of performance,
                developer experience, and long-term maintainability.
              </p>

              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <div className="mt-1 text-[#ff4a36]">
                    <FiCheckCircle size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium text-white text-[16px]">
                      Frontend Excellence
                    </h4>
                    <p className="text-[#696f81] text-[14px]">
                      React, Next.js, Tailwind CSS, Framer Motion
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1 text-[#8e8da0]">
                    <FiServer size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium text-white text-[16px]">
                      Robust Backend
                    </h4>
                    <p className="text-[#696f81] text-[14px]">
                      Node.js, Python, Go, Serverless Functions
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1 text-[#8e8da0]">
                    <FiDatabase size={18} />
                  </div>
                  <div>
                    <h4 className="font-medium text-white text-[16px]">
                      Scalable Data
                    </h4>
                    <p className="text-[#696f81] text-[14px]">
                      PostgreSQL, MongoDB, Redis, Supabase
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#000000] p-6 sm:p-8 grid grid-cols-2 gap-3">
              {[
                "Next.js",
                "React",
                "TypeScript",
                "Node.js",
                "PostgreSQL",
                "AWS",
                "Docker",
                "GraphQL",
              ].map((tech) => (
                <div
                  key={tech}
                  className="bg-[#26253b] p-4 rounded-[12px] text-center text-[14px] font-medium text-white"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14 max-w-[680px] mx-auto">
            <h2 className="font-display text-[36px] md:text-[48px] font-semibold text-white mb-4">
              How We Work
            </h2>
            <p className="text-[#8e8da0] text-[16px]">
              A transparent, collaborative process designed to deliver results,
              not just code.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {process.map((item, index) => (
              <div key={index} className="rounded-[20px] bg-[#26253b] p-7">
                <div className="font-accent-numeral text-[44px] text-[#535676] mb-3">
                  {item.step}
                </div>
                <h3 className="font-display text-[20px] font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-[#8e8da0] text-[14px] leading-[1.45]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[#26253b] p-12 md:p-16">
          <h2 className="font-display text-[36px] md:text-[54px] font-semibold text-white mb-8 leading-[1.02]">
            Ready to upgrade your{" "}
            <span className="text-[#ff4a36]">web presence?</span>
          </h2>
          <Link href="/book-meeting">
            <button className="btn-coral">Schedule a Consultation</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
