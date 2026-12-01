"use client";
import { motion } from "framer-motion";
import { FiMapPin, FiBriefcase, FiClock, FiArrowRight } from "react-icons/fi";
import { useState, useEffect } from "react";
import { getInvolvedApi } from "@/app/api/getInvolved";

export default function Careers() {
  const [openings, setOpenings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getInvolvedApi.getOptions();
        const filtered = (data ?? []).filter(
          (item: any) =>
            ((item?.type || item?.category || "") as string).toLowerCase() ===
            "careers"
        );
        setOpenings(filtered ?? []);
      } catch (err) {
        console.error("Failed to fetch careers", err);
        setOpenings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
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

  const renderJobCard = (job: any, index: number) => (
    <motion.div
      key={job._id || index}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="relative overflow-hidden rounded-[20px] bg-[#26253b] p-8"
      style={
        job.icon || job.image
          ? ({
              backgroundImage: `url(${job.icon || job.image})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            } as any)
          : undefined
      }
    >
      {(job.icon || job.image) && (
        <div className="absolute inset-0 bg-[#181824]/80 pointer-events-none" />
      )}
      <div className="relative z-10">
        <h3 className="font-display text-[24px] font-semibold text-white mb-3">
          {job.title}
        </h3>
        <p className="text-[#c4c4c8] text-[15px] leading-[1.45] mb-6">
          {job.description}
        </p>

        <div className="space-y-2.5 mb-7">
          <div className="flex items-center gap-2.5 text-[#8e8da0] text-[14px]">
            <FiBriefcase className="text-[#ff4a36]" />
            <span>{job.department || job.dept || ""}</span>
          </div>

          <div className="flex items-center gap-2.5 text-[#8e8da0] text-[14px]">
            <FiMapPin className="text-[#ff4a36]" />
            <span>{job.location || "Remote"}</span>
          </div>

          <div className="flex items-center gap-2.5 text-[#8e8da0] text-[14px]">
            <FiClock className="text-[#ff4a36]" />
            <span>{job.jobType || job.type || "—"}</span>
          </div>
        </div>

        <a
          href={job.applyLink || job.link || "#"}
          target="_blank"
          rel="noreferrer"
          className="w-full inline-flex px-6 py-3 bg-[#ff4a36] hover:opacity-90 rounded-[100px] font-medium text-white text-[14px] transition-opacity items-center justify-center gap-2"
        >
          <span>Apply Now</span>
          <FiArrowRight />
        </a>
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
          <span className="pill-tag inline-block mb-5">Careers</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Join Our <span className="text-[#ff4a36]">Team</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Build the future with us. We&apos;re looking for passionate and talented
            individuals ready to make an impact.
          </p>
        </motion.div>

        {openings.filter((j) => j.featured).length > 0 && (
          <div className="mb-14">
            <h2 className="font-display text-[28px] font-semibold text-white mb-6">
              Featured Jobs
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {openings.filter((j) => j.featured).map(renderJobCard)}
            </div>
          </div>
        )}

        <div>
          <h2 className="font-display text-[28px] font-semibold text-white mb-6">
            Other Openings
          </h2>
          {openings.filter((j) => !j.featured).length === 0 ? (
            <div className="rounded-[20px] bg-[#26253b] p-12 text-center text-[#8e8da0]">
              No other openings right now. Check back soon!
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {openings.filter((j) => !j.featured).map(renderJobCard)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
