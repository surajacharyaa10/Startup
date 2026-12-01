"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiTarget,
  FiEye,
  FiCompass,
  FiZap,
  FiHeart,
  FiTrendingUp,
} from "react-icons/fi";
import API_URL from "@/app/api/url";

export default function MissionVision() {
  const [mission, setMission] = useState<string | null>(null);
  const [vision, setVision] = useState<string | null>(null);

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
    let mounted = true;
    const fetchAbout = async () => {
      try {
        const res = await fetch(`${API_URL}/about`);
        const result = await res.json();
        let aboutObj = result?.success && result.data ? result.data : result;
        if (Array.isArray(aboutObj) && aboutObj.length > 0)
          aboutObj = aboutObj[0];
        if (aboutObj && mounted) {
          const normalized = normalizeBSON(aboutObj);
          if (normalized.vision) setVision(String(normalized.vision));
          if (normalized.mission) setMission(String(normalized.mission));
        }
      } catch (err) {
        // keep defaults
      }
    };
    fetchAbout();
    return () => {
      mounted = false;
    };
  }, []);

  const goals = [
    {
      icon: <FiZap className="w-6 h-6" />,
      title: "Innovation First",
      description:
        "Push boundaries with cutting-edge technology and creative solutions",
    },
    {
      icon: <FiHeart className="w-6 h-6" />,
      title: "Customer Success",
      description:
        "Deliver exceptional value and experiences that exceed expectations",
    },
    {
      icon: <FiTrendingUp className="w-6 h-6" />,
      title: "Sustainable Growth",
      description: "Build scalable solutions that grow with our clients' needs",
    },
    {
      icon: <FiCompass className="w-6 h-6" />,
      title: "Ethical Leadership",
      description:
        "Lead with integrity, transparency, and social responsibility",
    },
  ];

  const currentYear = new Date().getFullYear();
  const journeyGoals = [
    "Improve user experience",
    "Add more useful features",
    "Grow our community",
  ];

  return (
    <section className="w-full min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-16"
        >
          <span className="pill-tag inline-block mb-5">Purpose</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Mission &amp; <span className="text-[#ff4a36]">Vision</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Our guiding principles that shape our journey and define our purpose
          </p>
        </motion.div>

        {/* Vision Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="bg-[#26253b] rounded-[20px] p-8 md:p-12">
            <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
              <div className="w-14 h-14 bg-[#181824] rounded-[14px] flex items-center justify-center shrink-0">
                <FiEye className="w-7 h-7 text-[#ff4a36]" />
              </div>
              <div>
                <h2 className="font-display text-[32px] font-semibold text-white mb-3">
                  Our Vision
                </h2>
                <p className="text-[#c4c4c8] text-[17px] leading-[1.5]">
                  {vision ??
                    "To shape a smarter world powered by intelligent solutions, seamless user experiences, and technologies that empower businesses to thrive with confidence and creativity."}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {["Global Impact", "Innovation Leader", "Trusted Partner"].map(
                (item, index) => (
                  <div
                    key={index}
                    className="bg-[#181824] rounded-[14px] p-4 text-center"
                  >
                    <p className="text-white text-[14px] font-medium">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-[#26253b] rounded-[20px] p-8 md:p-12">
            <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
              <div className="w-14 h-14 bg-[#181824] rounded-[14px] flex items-center justify-center shrink-0">
                <FiTarget className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-display text-[32px] font-semibold text-white mb-3">
                  Our Mission
                </h2>
                <p className="text-[#c4c4c8] text-[17px] leading-[1.5]">
                  {mission ??
                    "We create future-ready products using purposeful design, advanced engineering, and strategic innovation — helping brands unlock new opportunities, maximize performance, and accelerate digital growth."}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                "Quality Excellence",
                "Client Success",
                "Continuous Innovation",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-[#181824] rounded-[14px] p-4 text-center"
                >
                  <p className="text-white text-[14px] font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Strategic Goals */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-[34px] md:text-[44px] font-semibold text-white text-center mb-12">
            Our Strategic Goals
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {goals.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#26253b] rounded-[20px] p-8"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-[#181824] rounded-[14px] flex items-center justify-center text-[#ff4a36] shrink-0">
                    {goal.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-[22px] font-semibold text-white mb-2">
                      {goal.title}
                    </h3>
                    <p className="text-[#8e8da0] text-[15px] leading-[1.45]">
                      {goal.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#26253b] rounded-[20px] p-10 md:p-12"
        >
          <h2 className="font-display text-[32px] font-semibold text-white text-center mb-10">
            Our Journey Forward
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => (
              <div
                key={offset}
                className="bg-[#181824] rounded-[20px] p-6 text-center"
              >
                <div className="font-accent-numeral text-[52px] text-[#ff4a36] mb-2">
                  {currentYear + offset}
                </div>
                <p className="text-[#c4c4c8] text-[15px]">
                  {journeyGoals[offset]}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
