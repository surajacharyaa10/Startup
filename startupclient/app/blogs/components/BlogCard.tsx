import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export interface Blog {
  _id: string | { $oid: string };
  title: string;
  content: string;
  image: string;
  slug: string;
  tags?: string[];
  category?: string;
  readTime?: string;
  views?: number;
  createdAt?: string;
  author?: string;
  type?: "standard" | "link";
  externalUrl?: string;
}

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div className="bg-[#26253b] rounded-[20px] overflow-hidden transition-transform duration-300 hover:-translate-y-1 flex flex-col h-full group">
      <div className="h-52 overflow-hidden bg-[#000000]">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3">
          {blog.category && (
            <span className="text-[12px] font-medium px-3 py-1 bg-[#181824] text-[#8e8da0] rounded-[100px]">
              {blog.category}
            </span>
          )}
          {blog.readTime && (
            <span className="text-[12px] text-[#696f81]">• {blog.readTime}</span>
          )}
        </div>

        <h2 className="font-display text-[21px] font-semibold text-white mb-2 line-clamp-2 tracking-[-0.02em] leading-[1.2]">
          {blog.title}
        </h2>

        <p className="text-[#8e8da0] text-[15px] leading-[1.45] line-clamp-3 mb-5 flex-grow">
          {blog.content}
        </p>

        <div className="mt-auto pt-4 border-t border-[#181824] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[12px] text-[#696f81]">
            <span className="text-[#8e8da0] font-medium">
              {blog.author || "Admin"}
            </span>
            {blog.createdAt && (
              <>
                <span>•</span>
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
              </>
            )}
          </div>

          <Link
            href={
              blog.type === "link" && blog.externalUrl
                ? blog.externalUrl
                : `/blogs/${blog.slug}`
            }
            target={blog.type === "link" ? "_blank" : undefined}
            className="text-white hover:text-[#ff4a36] text-[13px] font-medium flex items-center gap-1.5 transition-colors"
          >
            <span>Read More</span>
            <FiArrowRight className="w-3.5 h-3.5 text-[#ff4a36]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
