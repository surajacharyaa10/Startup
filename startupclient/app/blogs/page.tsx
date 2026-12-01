"use client";
import React, { useEffect, useState } from "react";
import API_URL from "../api/url";
import BlogCard, { Blog } from "./components/BlogCard";
import { motion } from "framer-motion";

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const controller = new AbortController();
        const res = await fetch(`${API_URL}/blogs`, {
          signal: controller.signal,
        });
        const result = await res.json();
        const blogData = Array.isArray(result) ? result : result?.data || [];
        setBlogs(blogData);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(blogs.map((blog) => blog.category).filter(Boolean))),
  ] as string[];

  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter((blog) => blog.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#181824] px-6 pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-14"
        >
          <span className="pill-tag inline-block mb-5">Journal</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Our <span className="text-[#ff4a36]">Blog</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Insights, tutorials, and thought leadership from our team of experts
          </p>
        </motion.div>

        {/* Category Filter */}
        {!loading && blogs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2.5 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-[100px] text-[14px] font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-[#ff4a36] text-white"
                    : "bg-[#26253b] text-[#8e8da0] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-[#26253b] h-[400px] rounded-[20px] animate-pulse"
              />
            ))}
          </div>
        ) : filteredBlogs.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredBlogs.map((blog, idx) => (
              <motion.div
                key={typeof blog._id === "string" ? blog._id : blog._id.$oid}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <BlogCard blog={blog} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center text-[#8e8da0] py-20 rounded-[20px] bg-[#26253b]">
            <p className="text-[16px]">No blogs found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
