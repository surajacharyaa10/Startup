"use client";
import { motion } from "framer-motion";
import { FiGithub, FiSearch } from "react-icons/fi";
import { useState, useEffect } from "react";
import Link from "next/link";
import { getInvolvedApi } from "@/app/api/getInvolved";

export default function Contribute() {
  const [rawOptions, setRawOptions] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const data = await getInvolvedApi.getOptions();
        setRawOptions(data ?? []);
      } catch (error) {
        console.error("Failed to fetch contribution options", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, []);

  const contributeItems = (rawOptions ?? [])
    .filter(
      (o) =>
        ((o?.type || o?.category || "") as string).toLowerCase() ===
        "contribute"
    )
    .filter((o) => {
      if (!searchTerm) return true;
      const s = searchTerm.toLowerCase();
      return (
        String(o.title || "").toLowerCase().includes(s) ||
        (o.benefits || []).join(" ").toLowerCase().includes(s) ||
        (o.requirements || []).join(" ").toLowerCase().includes(s)
      );
    });

  const featuredItems = contributeItems.filter((o) => o?.featured);
  const otherItems = contributeItems.filter((o) => !o?.featured);

  const renderCard = (item: any, index: number) => (
    <motion.div
      key={item._id || index}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="relative overflow-hidden rounded-[20px] bg-[#26253b] p-8 group"
      style={
        item.icon
          ? ({
              backgroundImage: `url(${item.icon})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            } as any)
          : undefined
      }
    >
      {item.icon && (
        <div className="absolute inset-0 bg-[#181824]/80 pointer-events-none" />
      )}
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display text-[22px] font-semibold text-white mb-2">
              {item.title}
            </h3>
            <p className="text-[#c4c4c8] text-[15px] leading-[1.45]">
              {item.description}
            </p>
          </div>
          <FiGithub className="w-6 h-6 text-[#8e8da0] group-hover:text-white transition-colors shrink-0" />
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="px-3 py-1 bg-[#181824] text-[#8e8da0] text-[12px] rounded-[100px]">
            {(item.benefits && item.benefits[0]) || "Open Source"}
          </span>
          <span className="px-3 py-1 bg-[#181824] text-[#8e8da0] text-[12px] rounded-[100px]">
            {item.requirements?.slice(0, 2).join(", ") || "Skills"}
          </span>
        </div>

        <div className="flex gap-3 items-center">
          {item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#ff4a36] hover:opacity-90 rounded-[100px] font-medium text-white text-[14px] transition-opacity"
            >
              <FiGithub />
              <span>Contribute on GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#181824] hover:bg-[#1e1e2e] rounded-[100px] font-medium text-white text-[14px] transition-colors"
            >
              <FiGithub />
              <span>View</span>
            </button>
          )}
          <span className="ml-auto text-[12px] text-[#8e8da0]">
            {new Date(
              item.createdAt || item.createdAtISO || Date.now()
            ).toLocaleDateString()}
          </span>
        </div>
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
          <span className="pill-tag inline-block mb-5">Open Source</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Contribute to <span className="text-[#ff4a36]">Projects</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45] mb-8">
            Join our open-source community and help build amazing software that
            makes a difference.
          </p>

          <div className="max-w-xl mx-auto relative">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-[#696f81]" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search projects, skills, tags..."
              className="w-full pl-12 pr-5 py-3.5 rounded-[100px] bg-[#26253b] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
            />
          </div>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-5 mb-12">
            {[1, 2].map((i) => (
              <div key={i} className="h-56 rounded-[20px] bg-[#26253b] animate-pulse" />
            ))}
          </div>
        ) : (
          <div>
            {featuredItems.length > 0 && (
              <div className="mb-12">
                <h2 className="font-display text-[28px] font-semibold text-white mb-6">
                  Featured Projects
                </h2>
                <div className="grid md:grid-cols-2 gap-5">
                  {featuredItems.map(renderCard)}
                </div>
              </div>
            )}

            <div>
              <h2 className="font-display text-[28px] font-semibold text-white mb-6">
                All Projects
              </h2>
              {otherItems.length === 0 && featuredItems.length === 0 ? (
                <div className="rounded-[20px] bg-[#26253b] p-12 text-center text-[#8e8da0]">
                  No open-source projects match your search.
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-5">
                  {otherItems.map(renderCard)}
                </div>
              )}
            </div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#26253b] rounded-[20px] p-10 md:p-12"
        >
          <h2 className="font-display text-[30px] font-semibold text-white text-center mb-10">
            Ready to Get Started?
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                step: "1",
                title: "Pick a Project",
                desc: "Choose a project that interests you",
              },
              {
                step: "2",
                title: "Read Guidelines",
                desc: "Review contribution guidelines",
              },
              {
                step: "3",
                title: "Start Contributing",
                desc: "Submit your first PR",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#181824] rounded-[20px] p-6 text-center"
              >
                <div className="w-10 h-10 bg-[#ff4a36] rounded-[100px] flex items-center justify-center text-white font-semibold text-[16px] mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="font-display text-[18px] text-white font-semibold mb-1.5">
                  {item.title}
                </h4>
                <p className="text-[#8e8da0] text-[14px]">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/projects/graduated">
              <button className="btn-coral">View All Projects</button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
