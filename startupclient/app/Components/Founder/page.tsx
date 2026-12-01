"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { founderApi, Founder as IFounder } from "@/app/api/founder";
import { contactApi, ContactData } from "@/app/api/contact";
import API_URL from "@/app/api/url";
import { getSocialIcon } from "../shared/socialUtils";

export default function Founder() {
  const [founder, setFounder] = useState<IFounder | null>(null);
  const [contact, setContact] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getImageUrl = (img: string) =>
    img?.startsWith("/uploads") ? `${API_URL}${img}` : img;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [founderData, contactData] = await Promise.all([
          founderApi.getFounder(),
          contactApi.getContact(),
        ]);
        setFounder(founderData);
        setContact(contactData);
      } catch (err: unknown) {
        console.error("Error fetching data:", err);
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-[#181824]">
        <div className="max-w-[960px] mx-auto px-6">
          <div className="h-64 rounded-[20px] bg-[#26253b] animate-pulse" />
        </div>
      </section>
    );
  }

  if (error || !founder) {
    return null;
  }

  const whatsappNumber =
    founder.whatsapp || contact?.whatsapp || founder.phone || contact?.phone;
  const cleanNumber = whatsappNumber ? whatsappNumber.replace(/\D/g, "") : "";

  return (
    <section className="py-20 bg-[#181824]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-[720px] mx-auto mb-14"
        >
          <span className="pill-tag inline-block mb-4">Leadership</span>
          <h2 className="font-display text-[40px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-white mb-4">
            Meet Our Founder
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#8e8da0] tracking-[-0.01em]">
            The visionary behind Eagle Infotech&apos;s success
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-[920px] mx-auto"
        >
          <div className="rounded-[20px] bg-[#26253b] p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center">
              <div className="shrink-0">
                <img
                  src={getImageUrl(founder.avatar)}
                  alt={founder.name}
                  className="w-40 h-40 md:w-44 md:h-44 rounded-[20px] object-cover bg-[#181824]"
                />
              </div>

              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-[28px] md:text-[32px] font-semibold text-white tracking-[-0.02em] mb-1">
                  {founder.name}
                </h3>
                <p className="text-[14px] font-medium text-[#ff4a36] tracking-[-0.01em] mb-4">
                  {founder.position}
                </p>
                <p className="text-[16px] text-[#c4c4c8] leading-[1.45] mb-3 italic tracking-[-0.01em]">
                  &quot;{founder.quote}&quot;
                </p>
                <p className="text-[15px] text-[#8e8da0] leading-[1.45] mb-6 tracking-[-0.01em]">
                  {founder.details}
                </p>

                <div className="flex flex-wrap gap-3 justify-center md:justify-start items-center">
                  {founder.socials?.map((social) => {
                    const Icon = getSocialIcon(social.platform);
                    const href = social.platform.toLowerCase().includes("email")
                      ? `mailto:${social.url}`
                      : social.url;

                    return (
                      <a
                        key={social._id}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#181824] rounded-[100px] flex items-center justify-center text-[#8e8da0] hover:text-white transition-colors"
                        title={social.platform}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}

                  {cleanNumber && (
                    <a
                      href={`https://wa.me/${cleanNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#ff4a36] hover:opacity-90 text-white rounded-[100px] text-[14px] font-medium tracking-[-0.01em] transition-opacity ml-1"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>Schedule a Call</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
