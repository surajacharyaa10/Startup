"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FiArchive, FiUsers, FiGitBranch } from "react-icons/fi";
import { projectsApi, Project } from "@/app/api/projects";
import API_URL from "@/app/api/url";

export default function ArchivedProjects() {
  const [products, setProducts] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi
      .getProjects("archived")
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
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-60 rounded-[20px] bg-[#26253b] animate-pulse" />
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
            <FiArchive className="w-3.5 h-3.5 text-[#ff4a36]" />
            <span>Archived</span>
          </div>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Archived <span className="text-[#ff4a36]">Projects</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Projects that have been deprecated or superseded by newer solutions.
          </p>
        </motion.div>

        {products.length === 0 ? (
          <div className="text-center py-20 rounded-[20px] bg-[#26253b]">
            <p className="text-[#8e8da0] text-[16px]">No archived projects.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#26253b] rounded-[20px] overflow-hidden opacity-85 hover:opacity-100 transition-opacity"
              >
                <div className="relative h-36 overflow-hidden bg-[#000000] grayscale">
                  {product.image && (
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-[20px] font-semibold text-white mb-1 tracking-[-0.02em]">
                    {product.name}
                  </h3>
                  <p className="text-[#8e8da0] text-[14px] mb-4">
                    {product.tagline}
                  </p>
                  <div className="flex items-center gap-4 text-[13px] text-[#696f81]">
                    <span className="flex items-center gap-1.5">
                      <FiUsers /> {product.contributors}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiGitBranch /> {product.stars}
                    </span>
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
