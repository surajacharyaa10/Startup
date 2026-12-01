"use client";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { useState, useEffect } from "react";
import { testimonialsApi, Testimonial } from "@/app/api/testimonials";
import API_URL from "@/app/api/url";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await testimonialsApi.getTestimonials();
        if (data && data.length > 0) {
          setTestimonials(data);
        }
      } catch (err) {
        console.error("Error fetching testimonials:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const displayTestimonials = testimonials.length > 0 ? testimonials : [];
  const getImageUrl = (img: string) =>
    img?.startsWith("/uploads") ? `${API_URL}${img}` : img;

  return (
    <section className="py-20 bg-[#181824]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-[740px] mx-auto mb-14"
        >
          <span className="pill-tag inline-block mb-4">Testimonials</span>
          <h2 className="font-display text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-white mb-4">
            Client Success Stories
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#8e8da0] tracking-[-0.01em]">
            Don&apos;t just take our word for it. Here&apos;s what our clients say about
            working with us.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-56 rounded-[20px] bg-[#26253b] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {displayTestimonials.slice(0, 3).map((testimonial, index) => (
              <motion.div
                key={testimonial._id || index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[20px] bg-[#26253b] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-5">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className="w-3.5 h-3.5 fill-[#ff4a36] text-[#ff4a36]"
                      />
                    ))}
                  </div>

                  <p className="text-[16px] text-[#c4c4c8] leading-[1.45] tracking-[-0.01em] mb-6">
                    &quot;{testimonial.content}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#181824]">
                  <img
                    src={getImageUrl(testimonial.image)}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover bg-[#181824]"
                  />
                  <div>
                    <h4 className="text-[14px] font-medium text-white tracking-[-0.01em]">
                      {testimonial.name}
                    </h4>
                    <p className="text-[12px] text-[#8e8da0] tracking-[-0.01em]">
                      {testimonial.role}
                    </p>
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
