"use client";
import { motion } from "framer-motion";
import {
  FiHeart,
  FiUsers,
  FiCalendar,
  FiAward,
  FiCheckCircle,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import Link from "next/link";
import { getInvolvedApi } from "@/app/api/getInvolved";

interface VolunteerRole {
  id: string;
  title: string;
  description?: string;
  commitment?: string;
  skills: string[];
  openings: number;
  benefits: string[];
  link?: string;
  featured?: boolean;
  icon?: string;
}

export default function Volunteer() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [volunteerRoles, setVolunteerRoles] = useState<VolunteerRole[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const data = await getInvolvedApi.getOptions();
        const filtered = (data ?? []).filter(
          (item: any) =>
            ((item?.type || item?.category || "") as string).toLowerCase() ===
            "volunteer"
        );

        setVolunteerRoles(
          filtered.map((item) => ({
            id: item._id,
            title: item.title,
            description: item.description,
            commitment: "Flexible",
            skills: (item.requirements ?? []) as string[],
            openings: Math.floor(Math.random() * 5) + 1,
            benefits: (item.benefits ?? []) as string[],
            link: item.link,
            icon: item.icon,
            featured: (item as any).featured ?? false,
          }))
        );
      } catch (error) {
        console.error("Failed to fetch volunteer roles", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#181824] pt-36 pb-20 px-6">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-5">
          {[1, 2].map((i) => (
            <div key={i} className="h-64 rounded-[20px] bg-[#26253b] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const renderRoleCard = (role: VolunteerRole, index: number) => (
    <motion.div
      key={role.id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="relative overflow-hidden rounded-[20px] bg-[#26253b] p-8"
      style={
        role.icon
          ? ({
              backgroundImage: `url(${role.icon})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            } as any)
          : undefined
      }
    >
      {role.icon && (
        <div className="absolute inset-0 bg-[#181824]/80 pointer-events-none" />
      )}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-4">
          <h3 className="font-display text-[22px] font-semibold text-white">
            {role.title}
          </h3>
          <span className="px-3 py-1 bg-[#181824] text-[#ff4a36] text-[12px] font-medium rounded-[100px] shrink-0">
            {role.openings} openings
          </span>
        </div>

        <p className="text-[#c4c4c8] text-[15px] mb-6 leading-[1.45]">
          {role.description}
        </p>

        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-2 text-[#8e8da0] text-[14px]">
            <FiCalendar className="text-[#ff4a36]" />
            <span>Commitment: {role.commitment}</span>
          </div>

          <div>
            <p className="text-[#8e8da0] text-[13px] mb-2">Required Skills:</p>
            <div className="flex flex-wrap gap-2">
              {role.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-[#181824] text-[#c4c4c8] text-[12px] rounded-[100px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setSelectedRole(selectedRole === role.id ? null : role.id)
          }
          className="text-white hover:text-[#ff4a36] text-[14px] font-medium mb-4 transition-colors"
        >
          {selectedRole === role.id ? "Hide Benefits" : "View Benefits"}
        </button>

        {selectedRole === role.id && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2 mb-6"
          >
            {role.benefits.map((benefit, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-[#c4c4c8] text-[14px]"
              >
                <FiCheckCircle className="text-[#ff4a36] shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </motion.div>
        )}

        {role.link && (
          <a
            href={role.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full block text-center px-6 py-3 bg-[#ff4a36] hover:opacity-90 rounded-[100px] font-medium text-white text-[14px] transition-opacity"
          >
            Apply Now
          </a>
        )}
      </div>
    </motion.div>
  );

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-16"
        >
          <span className="pill-tag inline-block mb-5">Get Involved</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Volunteer <span className="text-[#ff4a36]">With Us</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Make a difference in the tech community. Share your skills, inspire
            others, and grow together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 bg-[#26253b] rounded-[20px] p-8 md:p-12"
        >
          <h2 className="font-display text-[30px] font-semibold text-white text-center mb-10">
            Why Volunteer?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <FiHeart className="w-6 h-6" />,
                title: "Give Back",
                description: "Help others succeed in their tech journey",
              },
              {
                icon: <FiUsers className="w-6 h-6" />,
                title: "Build Network",
                description: "Connect with like-minded professionals",
              },
              {
                icon: <FiAward className="w-6 h-6" />,
                title: "Gain Experience",
                description: "Develop leadership and mentoring skills",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#181824] rounded-[20px] p-7 text-center"
              >
                <div className="w-12 h-12 bg-[#26253b] rounded-[14px] flex items-center justify-center text-[#ff4a36] mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-[20px] font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-[#8e8da0] text-[14px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div>
          <h2 className="font-display text-[30px] font-semibold text-white mb-8">
            Available Positions
          </h2>

          {volunteerRoles.filter((r) => r.featured).length > 0 && (
            <div className="mb-10">
              <h3 className="font-display text-[22px] font-semibold text-white mb-5">
                Featured Roles
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                {volunteerRoles.filter((r) => r.featured).map(renderRoleCard)}
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            {volunteerRoles.filter((r) => !r.featured).map(renderRoleCard)}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-[#8e8da0] text-[15px] mb-5">
            Don&apos;t see a role that fits? We&apos;d still love to hear from you!
          </p>
          <Link href="/contact">
            <button className="btn-plum">Contact Us</button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
