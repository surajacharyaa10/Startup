"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiPlayCircle,
  FiUsers,
  FiActivity,
  FiCheck,
  FiMic,
  FiLayers,
  FiCode,
  FiCloud,
  FiCpu,
  FiX,
} from "react-icons/fi";
import API_URL from "@/app/api/url";

export default function Hero() {
  const [reels, setReels] = useState<any[]>([]);
  const [playReel, setPlayReel] = useState(false);
  const [activeNav, setActiveNav] = useState("Active Sprints");

  useEffect(() => {
    const fetchReels = async () => {
      try {
        const res = await fetch(`${API_URL}/reels`);
        const data = await res.json();
        const reelsData = Array.isArray(data) ? data : data?.data ?? [];
        setReels(reelsData);
      } catch (err) {
        console.error("Failed to fetch reels:", err);
      }
    };
    fetchReels();
  }, []);

  const handlePlayReel = () => {
    if (reels.length > 0) {
      setPlayReel(true);
    }
  };

  const sidebarItems = [
    { label: "Active Sprints", icon: <FiLayers className="w-4 h-4" /> },
    { label: "Web & Mobile", icon: <FiCode className="w-4 h-4" /> },
    { label: "Cloud & DevOps", icon: <FiCloud className="w-4 h-4" /> },
    { label: "AI Automation", icon: <FiCpu className="w-4 h-4" /> },
  ];

  const sprintTasks = [
    { title: "Architecture & Scalable API Delivery", tag: "Engineering", done: true, initials: "EI" },
    { title: "Product Interface & Design System", tag: "Design", done: true, initials: "UX" },
    { title: "Automated CI/CD & Cloud Deployment", tag: "DevOps", done: false, initials: "CD" },
    { title: "Intelligent Workflow & AI Integration", tag: "AI Lab", done: false, initials: "AI" },
  ];

  return (
    <section className="relative bg-[#181824] pt-36 pb-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Centered Editorial Hero Headline Block */}
        <div className="max-w-[820px] mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-[100px] bg-[#26253b] px-4 py-1.5 text-[12px] font-medium tracking-[-0.02em] text-[#8e8da0]">
            <span className="w-2 h-2 rounded-full bg-[#ff4a36]" />
            <span>Eagle Infotech — Product & Engineering Studio</span>
          </div>

          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[82px] font-semibold leading-[0.95] tracking-[-0.02em] text-white">
            We Build Products
            <span className="block text-[#ff4a36] mt-2">
              That Go Beyond Expectations
            </span>
          </h1>

          <p className="text-[16px] sm:text-[18px] text-[#8e8da0] max-w-[600px] mx-auto leading-[1.4] tracking-[-0.02em]">
            Great ideas deserve more than just execution — they deserve
            thoughtful strategy, smart design, and strong engineering.
          </p>

          {/* Primary Coral CTA + Ghost Secondary */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/projects/archived"
              className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-[#ff4a36] px-7 py-3.5 text-[16px] font-medium tracking-[-0.01em] text-white transition-all hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto"
            >
              <span>Start Your Project</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={handlePlayReel}
              className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-[#26253b] hover:bg-[#302f4b] px-7 py-3.5 text-[16px] font-medium tracking-[-0.01em] text-white transition-colors w-full sm:w-auto"
            >
              <FiPlayCircle className="w-4 h-4 text-[#8e8da0]" />
              <span>Watch Showreel</span>
            </button>
          </div>

          {/* Desaturated Trust Strip */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-8 text-[14px] font-medium text-[#8e8da0] tracking-[-0.01em]">
            <div className="flex items-center gap-2">
              <FiUsers className="w-4 h-4 text-[#a3a3a7]" />
              <span>50+ Happy Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <FiActivity className="w-4 h-4 text-[#a3a3a7]" />
              <span>99.9% Uptime</span>
            </div>
          </div>
        </div>

        {/* Aubergine Product Frame */}
        <div className="mt-14 max-w-[1080px] mx-auto">
          <div className="rounded-[20px] bg-[#000000] p-3 sm:p-4 shadow-[0_10px_15px_rgba(0,0,0,0.25)]">
            {playReel && reels.length > 0 ? (
              <div className="relative rounded-[14px] overflow-hidden bg-[#181824]">
                <button
                  type="button"
                  onClick={() => setPlayReel(false)}
                  aria-label="Close showreel"
                  className="absolute top-3 right-3 z-20 w-9 h-9 rounded-[100px] bg-[#26253b] text-white flex items-center justify-center hover:bg-[#ff4a36] transition-colors"
                >
                  <FiX className="w-4 h-4" />
                </button>
                <video
                  src={reels[0].videoUrl}
                  controls
                  autoPlay
                  className="w-full h-[320px] sm:h-[440px] object-cover"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                {/* App Sidebar (240px aesthetic) */}
                <div className="lg:col-span-3 bg-[#181824] rounded-[14px] p-4 flex flex-col justify-between min-h-[260px]">
                  <div>
                    <div className="text-[12px] font-medium text-[#696f81] px-3 mb-3 tracking-[-0.01em]">
                      Workspace
                    </div>
                    <div className="space-y-1">
                      {sidebarItems.map((item) => {
                        const isActive = activeNav === item.label;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => setActiveNav(item.label)}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-[14px] tracking-[-0.01em] transition-colors text-left ${
                              isActive
                                ? "text-white bg-[#26253b] border-l-2 border-[#ff4a36]"
                                : "text-[#8e8da0] hover:text-white"
                            }`}
                          >
                            {item.icon}
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#26253b] flex items-center gap-3 px-2">
                    <div className="w-7 h-7 rounded-full bg-[#26253b] text-white text-[11px] font-medium flex items-center justify-center">
                      EI
                    </div>
                    <div className="text-[12px] text-[#8e8da0] truncate">
                      Eagle Delivery OS
                    </div>
                  </div>
                </div>

                {/* Main Content Area (#26253b) */}
                <div className="lg:col-span-6 bg-[#26253b] rounded-[14px] p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-[12px] text-[#8e8da0] tracking-[-0.01em]">
                          Delivery Roadmap
                        </span>
                        <h2 className="font-display text-[20px] font-semibold text-white tracking-[-0.02em]">
                          {activeNav}
                        </h2>
                      </div>
                      <span className="rounded-[100px] bg-[#181824] px-3 py-1 text-[12px] font-medium text-[#8e8da0]">
                        4 Milestones
                      </span>
                    </div>

                    <div className="divide-y divide-[#181824]">
                      {sprintTasks.map((task, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-3 py-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                                task.done
                                  ? "bg-[#535676] text-white"
                                  : "border border-[#696f81]"
                              }`}
                            >
                              {task.done && <FiCheck className="w-2.5 h-2.5" />}
                            </span>
                            <span
                              className={`text-[14px] sm:text-[15px] tracking-[-0.01em] truncate ${
                                task.done
                                  ? "line-through text-[#8e8da0]"
                                  : "text-white"
                              }`}
                            >
                              {task.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="hidden sm:inline-block rounded-[100px] bg-[#181824] px-2.5 py-0.5 text-[11px] font-medium text-[#8e8da0]">
                              {task.tag}
                            </span>
                            <span className="w-5 h-5 rounded-full bg-[#181824] text-[10px] font-medium text-[#8e8da0] flex items-center justify-center">
                              {task.initials}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Prompt Pill */}
                  <div className="mt-5 rounded-[100px] bg-[#181824] px-4 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-[#ff4a36] shrink-0" />
                      <span className="text-[13px] text-[#8e8da0] truncate tracking-[-0.01em]">
                        Ask Eagle Studio to scope your next product sprint...
                      </span>
                    </div>
                    <FiMic className="w-4 h-4 text-[#8e8da0] shrink-0" />
                  </div>
                </div>

                {/* Right Media / Telemetry Panel */}
                <div className="lg:col-span-3 bg-[#181824] rounded-[14px] p-5 flex flex-col justify-between">
                  <div>
                    <span className="text-[12px] text-[#8e8da0] tracking-[-0.01em]">
                      Production Status
                    </span>
                    <div className="font-accent-numeral text-[52px] text-white mt-2">
                      99.9%
                    </div>
                    <p className="text-[13px] text-[#696f81] mt-1 leading-[1.35]">
                      Continuous deployment &amp; zero-downtime engineering across client clouds.
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#26253b]">
                    <Link
                      href="/book-meeting"
                      className="w-full inline-flex items-center justify-between rounded-[100px] bg-[#26253b] hover:bg-[#302f4b] px-4 py-2.5 text-[13px] font-medium text-white transition-colors"
                    >
                      <span>Book Discovery</span>
                      <FiArrowRight className="w-3.5 h-3.5 text-[#ff4a36]" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
