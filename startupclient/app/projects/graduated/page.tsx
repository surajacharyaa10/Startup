"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FiCheck, FiUsers, FiGitBranch, FiAward } from "react-icons/fi";
import { projectsApi, Project } from "@/app/api/projects";
import API_URL from "@/app/api/url";

export default function GraduatedProjects() {
  const [products, setProducts] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi
      .getProjects("graduated")
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getImageUrl = (img: string) =>
    img?.startsWith("/uploads") ? `${API_URL}${img}` : img;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#181824] pt-36 pb-20 px-6">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-5">
          {[1, 2].map((i) => (
            <div key={i} className="h-80 rounded-[20px] bg-[#26253b] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#26253b] text-[#8e8da0] rounded-[100px] text-[12px] font-medium mb-6">
            <FiAward className="w-3.5 h-3.5 text-[#ff4a36]" />
            <span>Production Ready</span>
          </div>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Graduated <span className="text-[#ff4a36]">Products</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Mature, production-ready products trusted by enterprises worldwide.
          </p>
        </motion.div>

        {products.length === 0 ? (
          <div className="text-center py-20 rounded-[20px] bg-[#26253b]">
            <p className="text-[#8e8da0] text-[16px]">
              No graduated projects yet.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#26253b] rounded-[20px] overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-52 overflow-hidden bg-[#000000]">
                  {product.image && (
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#181824]/90 text-white text-[12px] font-medium rounded-[100px] inline-flex items-center gap-1.5">
                      <FiCheck className="text-[#ff4a36]" /> Stable
                    </span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-[24px] font-semibold text-white mb-1 tracking-[-0.02em]">
                    {product.name}
                  </h3>
                  <p className="text-[#ff4a36] text-[14px] font-medium mb-3">
                    {product.tagline}
                  </p>
                  <p className="text-[#8e8da0] text-[15px] mb-5 line-clamp-2 leading-[1.45]">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-5 text-[13px] text-[#8e8da0] mb-5">
                    <span className="flex items-center gap-1.5">
                      <FiUsers className="text-[#a3a3a7]" />
                      {product.contributors} contributors
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiGitBranch className="text-[#a3a3a7]" />
                      {product.stars} stars
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((t, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-[#181824] text-[#8e8da0] text-[12px] rounded-[100px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
