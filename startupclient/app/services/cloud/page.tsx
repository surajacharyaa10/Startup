"use client";
import { motion } from "framer-motion";
import {
  FiCloud,
  FiLock,
  FiActivity,
  FiSettings,
  FiDatabase,
  FiRefreshCw,
} from "react-icons/fi";
import Link from "next/link";

export default function CloudSolutions() {
  const features = [
    {
      icon: <FiCloud />,
      title: "Cloud Native",
      desc: "Architectures designed specifically for the cloud, utilizing microservices and serverless functions.",
    },
    {
      icon: <FiRefreshCw />,
      title: "CI/CD Pipelines",
      desc: "Automated testing and deployment flows that let you ship code multiple times a day with confidence.",
    },
    {
      icon: <FiLock />,
      title: "DevSecOps",
      desc: "Security isn't an afterthought. It's integrated into every step of the build and deploy process.",
    },
    {
      icon: <FiActivity />,
      title: "24/7 Monitoring",
      desc: "Real-time observability stacks that alert us to issues before your users even notice them.",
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
            <span className="pill-tag inline-block mb-6">Cloud &amp; DevOps</span>
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] font-semibold leading-[0.95] tracking-[-0.02em] text-white mb-6">
              Scale Without
              <span className="block text-[#ff4a36] mt-2">Growing Pains.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] text-[#8e8da0] leading-[1.45] max-w-[600px] mx-auto mb-10">
              Your infrastructure should be an asset, not a bottleneck. We build
              resilient, auto-scaling cloud systems that handle millions of
              requests without breaking a sweat.
            </p>
            <Link href="/book-meeting">
              <button className="btn-coral">Optimize Your Cloud</button>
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

      {/* Infrastructure as Code */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-[36px] md:text-[48px] font-semibold text-white mb-5 leading-[1.05]">
                Infrastructure as Code (IaC)
              </h2>
              <p className="text-[#8e8da0] text-[16px] mb-8 leading-[1.45]">
                We don&apos;t manually click buttons in the AWS console. We define
                your entire infrastructure in code (Terraform, Pulumi), making
                it version-controlled, reproducible, and audit-ready.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-[#26253b] rounded-[20px]">
                  <FiSettings className="text-[#ff4a36] text-xl mb-3" />
                  <h4 className="font-display font-semibold text-white mb-1">
                    Reproducible
                  </h4>
                  <p className="text-[13px] text-[#8e8da0]">
                    Spin up staging envs in minutes.
                  </p>
                </div>
                <div className="p-5 bg-[#26253b] rounded-[20px]">
                  <FiDatabase className="text-[#ff4a36] text-xl mb-3" />
                  <h4 className="font-display font-semibold text-white mb-1">
                    Disaster Recovery
                  </h4>
                  <p className="text-[13px] text-[#8e8da0]">
                    Restore entire stacks instantly.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#000000] p-7 rounded-[20px] font-mono text-[13px] leading-[1.6] overflow-x-auto">
              <div className="flex gap-2 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff4a36]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#535676]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#26253b]" />
              </div>
              <div className="text-[#8e8da0]">
                resource <span className="text-[#ff4a36]">&quot;aws_s3_bucket&quot;</span>{" "}
                <span className="text-white">&quot;app_data&quot;</span> {`{`}
              </div>
              <div className="pl-4 text-[#c4c4c8]">
                bucket = <span className="text-[#ff4a36]">&quot;startup-production-data&quot;</span>
              </div>
              <div className="pl-4 text-[#c4c4c8]">
                acl    = <span className="text-[#ff4a36]">&quot;private&quot;</span>
              </div>
              <div className="pl-4 text-[#c4c4c8]">tags = {`{`}</div>
              <div className="pl-8 text-[#c4c4c8]">
                Environment = <span className="text-[#ff4a36]">&quot;Production&quot;</span>
              </div>
              <div className="pl-8 text-[#c4c4c8]">
                ManagedBy   = <span className="text-[#ff4a36]">&quot;Terraform&quot;</span>
              </div>
              <div className="pl-4 text-[#c4c4c8]">{`}`}</div>
              <div className="text-[#8e8da0]">{`}`}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-[1200px] mx-auto rounded-[20px] bg-[#26253b] p-12 md:p-16">
          <h2 className="font-display text-[36px] md:text-[54px] font-semibold text-white mb-8">
            Stop worrying about{" "}
            <span className="text-[#ff4a36]">downtime.</span>
          </h2>
          <Link href="/book-meeting">
            <button className="btn-coral">Talk to an Architect</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
