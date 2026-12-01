"use client";
import { motion } from "framer-motion";
import { FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";
import { useEffect, useState } from "react";
import Link from "next/link";
import API_URL from "@/app/api/url";

export default function OurTeam() {
  const [leadership, setLeadership] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/team-department`);
        const result = await res.json();
        const data = result?.data ?? result;
        if (!data) return;
        const item = Array.isArray(data) ? data[0] : data;
        setLeadership(item.leadership || []);
        setDepartments(item.departments || []);
      } catch (err) {
        console.error("Failed to fetch Team and Department:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="w-full min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-20"
        >
          <span className="pill-tag inline-block mb-5">People</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Meet Our <span className="text-[#ff4a36]">Team</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            The brilliant minds behind the magic. Together, we&apos;re building the
            future of technology and innovation.
          </p>
        </motion.div>

        {/* Leadership Team */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-[34px] md:text-[44px] font-semibold text-white text-center mb-12">
            Leadership Team
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#26253b] rounded-[20px] p-8 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-32 h-32 mb-6 rounded-[20px] overflow-hidden bg-[#181824]">
                    <img
                      src={leader.avatar}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="font-display text-[22px] font-semibold text-white mb-1">
                    {leader.name}
                  </h3>
                  <p className="text-[#ff4a36] text-[13px] font-medium mb-4">
                    {leader.role}
                  </p>
                  <p className="text-[#8e8da0] text-[14px] leading-[1.45] mb-6">
                    {leader.bio}
                  </p>

                  <div className="flex gap-3">
                    <a
                      href={leader.linkedin}
                      className="w-9 h-9 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                    >
                      <FiLinkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={leader.twitter}
                      className="w-9 h-9 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                    >
                      <FiTwitter className="w-4 h-4" />
                    </a>
                    <a
                      href={leader.email}
                      className="w-9 h-9 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                    >
                      <FiMail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Departments */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-[34px] md:text-[44px] font-semibold text-white text-center mb-12">
            Our Departments
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#26253b] rounded-[20px] p-8 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-5 bg-[#181824] rounded-[14px] flex items-center justify-center text-2xl">
                  {dept.icon}
                </div>
                <h3 className="font-display text-[22px] font-semibold text-white mb-2">
                  {dept.name}
                </h3>
                <p className="text-[#8e8da0] text-[14px]">
                  <span className="font-accent-numeral text-[40px] text-white mr-1.5">
                    {dept.members}
                  </span>
                  Members
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Culture Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#26253b] rounded-[20px] p-10 md:p-14"
        >
          <h2 className="font-display text-[32px] md:text-[42px] font-semibold text-white text-center mb-4">
            Our Culture
          </h2>
          <p className="text-[#8e8da0] text-[16px] text-center mb-10 max-w-2xl mx-auto">
            We believe in fostering a collaborative, inclusive, and innovative
            environment where every team member can thrive and make an impact.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Work-Life Balance",
                desc: "Flexible hours & remote options",
              },
              {
                title: "Growth Opportunities",
                desc: "Continuous learning & development",
              },
              {
                title: "Inclusive Environment",
                desc: "Diverse & welcoming culture",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-[#181824] rounded-[20px] p-6 text-center"
              >
                <h4 className="font-display text-[18px] font-semibold text-white mb-2">
                  {value.title}
                </h4>
                <p className="text-[#8e8da0] text-[14px]">{value.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/careers">
              <button className="btn-coral">Join Our Team</button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
