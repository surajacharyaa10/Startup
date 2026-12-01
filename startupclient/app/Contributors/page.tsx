"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { useEffect, useState } from "react";
import Link from "next/link";
import API_URL from "@/app/api/url";

interface Contributor {
  name: string;
  role: string;
  avatar: string;
  contributions: number;
  github: string;
  linkedin: string;
  twitter: string;
}

export default function Contributors() {
  const [contributors, setContributors] = useState<Contributor[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/contributors`);
        const result = await res.json();
        const data =
          result?.success && Array.isArray(result.data)
            ? result.data
            : Array.isArray(result)
              ? result
              : [];
        setContributors(data);
      } catch (err) {
        console.error("Failed to fetch contributors:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="w-full min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-16"
        >
          <span className="pill-tag inline-block mb-5">Community</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Our <span className="text-[#ff4a36]">Contributors</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Meet the talented individuals who bring magic to life through their
            dedication, creativity, and exceptional skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {contributors.map((contributor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-[#26253b] rounded-[20px] p-8 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-28 h-28 mb-5 rounded-[20px] overflow-hidden bg-[#181824]">
                  <img
                    src={contributor.avatar}
                    alt={contributor.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="font-display text-[22px] font-semibold text-white mb-1">
                  {contributor.name}
                </h3>
                <p className="text-[#ff4a36] text-[13px] font-medium mb-4">
                  {contributor.role}
                </p>

                <div className="flex items-center gap-2 mb-6 text-[14px]">
                  <span className="text-[#8e8da0]">Contributions:</span>
                  <span className="text-white font-medium">
                    {contributor.contributions}
                  </span>
                </div>

                <div className="flex gap-3">
                  <a
                    href={contributor.github}
                    className="w-9 h-9 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                  >
                    <FiGithub className="w-4 h-4" />
                  </a>
                  <a
                    href={contributor.linkedin}
                    className="w-9 h-9 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                  >
                    <FiLinkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={contributor.twitter}
                    className="w-9 h-9 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                  >
                    <FiTwitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#26253b] rounded-[20px] p-12 text-center"
        >
          <h2 className="font-display text-[32px] md:text-[42px] font-semibold text-white mb-4">
            Want to Join Our Team?
          </h2>
          <p className="text-[#8e8da0] text-[16px] mb-8 max-w-2xl mx-auto">
            We&apos;re always looking for talented individuals to contribute to our
            projects.
          </p>
          <Link href="/contribute">
            <button className="btn-coral">Become a Contributor</button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
