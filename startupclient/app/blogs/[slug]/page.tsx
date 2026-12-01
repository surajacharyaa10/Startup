"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import API_URL from "@/app/api/url";
import MarkdownRenderer from "../components/MarkdownRenderer";
import { Blog } from "../components/BlogCard";
import { mockBlogs } from "../data/mockBlogs";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiArrowLeft, FiClock, FiCalendar } from "react-icons/fi";

const formatContent = (content: string) => {
  if (!content) return "";
  if (content.includes("```") || content.includes("## ")) return content;

  let formatted = content;
  const headings = [
    "Introduction:",
    "What Are React Server Components?",
    "Benefits of React Server Components",
    "Example: Creating a Server Component",
    "What Are Server Actions?",
    "Benefits of Server Actions",
    "Example: Using Server Actions",
    "Conclusion:",
  ];

  headings.forEach((heading) => {
    formatted = formatted.replace(
      new RegExp(`(\\r\\n|\\n|^)${heading.replace("?", "\\?")}`, "g"),
      `\n\n## ${heading}`
    );
  });

  formatted = formatted.replace(
    /(\/\/ app\/[\s\S]*?)(?=\s*(?:In this example|What Are|Benefits|Example|Conclusion|\/\/ app\/|$))/g,
    "\n```javascript\n$1\n```\n"
  );

  return formatted;
};

export default function BlogDetails() {
  const { slug } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`${API_URL}/blogs/${slug}`);
        if (!res.ok) throw new Error(`Failed to fetch blog: ${res.status}`);
        const text = await res.text();
        const result = JSON.parse(text);
        setBlog(result?.data ?? result);
      } catch (err) {
        const foundBlog = mockBlogs.find((b) => b.slug === slug);
        if (foundBlog) {
          console.warn(
            `Backend fetch failed (${err instanceof Error ? err.message : "Unknown error"}). Using mock data.`
          );
          setBlog(foundBlog);
          setError(null);
        } else {
          setError("Failed to load blog details. Please try again later.");
        }
      }
    };

    fetchBlog();
  }, [slug]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#181824] flex items-center justify-center px-6">
        <div className="text-center rounded-[20px] bg-[#26253b] p-10 max-w-md w-full">
          <h2 className="font-display text-2xl font-semibold text-white mb-3">
            Unable to load article
          </h2>
          <p className="text-[#8e8da0] mb-6 text-[15px]">{error}</p>
          <Link href="/blogs" className="btn-coral inline-block">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#181824] pt-40 px-6">
        <div className="max-w-[900px] mx-auto h-80 rounded-[20px] bg-[#26253b] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#181824] pb-20 relative">
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#ff4a36] origin-left z-50"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <div className="relative h-[56vh] min-h-[380px] w-full overflow-hidden bg-[#000000]">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <img
            src={blog.image}
            className="w-full h-full object-cover opacity-55"
            alt={blog.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181824] via-[#181824]/60 to-transparent" />
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-[960px] mx-auto z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-white hover:text-[#c4c4c8] mb-6 bg-[#26253b]/90 px-4 py-2 rounded-[100px] text-[13px] font-medium transition-colors"
            >
              <FiArrowLeft className="w-3.5 h-3.5" /> Back to Blogs
            </Link>

            <h1 className="font-display text-[36px] md:text-[56px] font-semibold text-white mb-6 leading-[1.02] tracking-[-0.02em]">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-5 text-[#c4c4c8] text-[14px]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#26253b] flex items-center justify-center text-white text-[12px] font-medium">
                  {blog.author ? blog.author[0] : "A"}
                </div>
                <span className="font-medium text-white">
                  {blog.author || "Admin"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#8e8da0]">
                <FiCalendar className="text-[#ff4a36]" />
                <span>
                  {blog.createdAt
                    ? new Date(blog.createdAt).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : new Date().toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#8e8da0]">
                <FiClock className="text-[#ff4a36]" />
                <span>{blog.readTime || "5 min read"}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-[900px] mx-auto px-6 -mt-4 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#26253b] rounded-[20px] p-8 md:p-12"
        >
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8 border-b border-[#181824] pb-6">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-[#181824] text-[#8e8da0] rounded-[100px] text-[12px] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <MarkdownRenderer content={formatContent(blog.content)} />
        </motion.div>
      </div>
    </div>
  );
}
