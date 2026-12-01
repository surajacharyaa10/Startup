"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import API_URL from "@/app/api/url";

type Service = {
  title?: string;
  name?: string;
  desc?: string;
  description?: string;
  icon?: string;
  bg?: string;
  color?: string;
};

function normalizeBSON(value: any): any {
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
}

export default function Services() {
  const [services, setServices] = useState<Service[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(`${API_URL}/services`);
        const data = await res.json().catch(() => null);
        let body = data && data.success && data.data ? data.data : data;
        if (!body) {
          setServices([]);
          return;
        }
        if (!Array.isArray(body)) {
          if (Array.isArray(body.services)) body = body.services;
          else body = [body];
        }
        const normalized = normalizeBSON(body) as Service[];
        setServices(normalized);
      } catch (err) {
        console.warn("Failed to fetch /services:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const items = services ?? [];

  return (
    <section className="bg-[#181824] py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-[1200px] mx-auto px-6"
      >
        <div className="text-center max-w-[740px] mx-auto mb-14">
          <span className="pill-tag inline-block mb-4">Capabilities</span>
          <h2 className="font-display text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-white mb-4">
            Our Services
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#8e8da0] leading-[1.4] tracking-[-0.02em]">
            Comprehensive solutions designed to accelerate your digital
            transformation journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-56 rounded-[20px] bg-[#26253b] animate-pulse"
              />
            ))
          ) : items.length === 0 ? (
            <p className="text-center text-[#8e8da0] col-span-3 py-12">
              No services available.
            </p>
          ) : (
            items.map((service, index) => {
              const title = service.title || service.name || "Service";
              const desc = service.desc || service.description || "";
              const icon = service.icon || "⚙️";
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-[20px] bg-[#26253b] p-7 transition-transform duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 mb-6 rounded-[14px] bg-[#181824] flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                    {icon}
                  </div>
                  <h3 className="font-display text-[22px] font-semibold text-white tracking-[-0.02em] mb-2">
                    {title}
                  </h3>
                  <p className="text-[15px] text-[#8e8da0] leading-[1.45] tracking-[-0.01em]">
                    {desc}
                  </p>
                </motion.div>
              );
            })
          )}
        </div>
      </motion.div>
    </section>
  );
}
