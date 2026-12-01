"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUsers,
  FiArrowRight,
} from "react-icons/fi";
import { eventsApi, Event } from "@/app/api/events";
import API_URL from "@/app/api/url";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function formatTimeLeft(ms: number): TimeLeft {
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    formatTimeLeft(Math.max(targetDate.getTime() - Date.now(), 0))
  );

  useEffect(() => {
    const calculate = () =>
      setTimeLeft(
        formatTimeLeft(Math.max(targetDate.getTime() - Date.now(), 0))
      );
    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-3">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div
          key={unit}
          className="bg-[#181824] rounded-[14px] p-2.5 md:p-3 text-center"
        >
          <div className="font-accent-numeral text-[28px] md:text-[36px] text-white mb-0.5">
            {String(value).padStart(2, "0")}
          </div>
          <div className="text-[#8e8da0] text-[11px] uppercase">{unit}</div>
        </div>
      ))}
    </div>
  );
}

const parseDate = (v: any): Date => {
  if (!v) return new Date();
  if (v instanceof Date) return v;
  if (typeof v === "string") return new Date(v);
  if (typeof v === "number") return new Date(v);
  if (typeof v === "object") {
    if ("$date" in v) {
      const d = v.$date;
      if (typeof d === "string") return new Date(d);
      if (typeof d === "object" && "$numberLong" in d)
        return new Date(Number(d.$numberLong));
    }
    if ("$numberLong" in v) return new Date(Number(v.$numberLong));
    if ("$numberInt" in v) return new Date(Number(v.$numberInt));
  }
  return new Date(String(v));
};

export default function UpcomingEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const POLL_MS = 15_000;

  useEffect(() => {
    let mounted = true;
    const fetchEvents = () => {
      eventsApi
        .getEvents("upcoming")
        .then((data) => {
          if (!mounted) return;
          setEvents(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    };
    fetchEvents();
    const id = setInterval(fetchEvents, POLL_MS);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  const getImageUrl = (img: string) =>
    img?.startsWith("/uploads") ? `${API_URL}${img}` : img;

  function EventCard({ event, index }: { event: Event; index: number }) {
    const targetDate = parseDate(event.date);

    return (
      <motion.div
        key={event._id}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 }}
        className="bg-[#26253b] rounded-[20px] overflow-hidden"
      >
        <div className="grid md:grid-cols-2">
          <div className="relative h-56 md:h-auto overflow-hidden bg-[#000000]">
            {event.image && (
              <img
                src={getImageUrl(event.image)}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-[#181824]/90 text-white text-[12px] font-medium rounded-[100px]">
                {event.category}
              </span>
            </div>
            {event.featured && (
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-[#ff4a36] text-white text-[12px] font-medium rounded-[100px]">
                  Featured
                </span>
              </div>
            )}
          </div>

          <div className="p-7 md:p-9">
            <h2 className="font-display text-[26px] md:text-[32px] font-semibold text-white mb-3 leading-[1.1]">
              {event.title}
            </h2>
            <p className="text-[#8e8da0] text-[15px] mb-5 line-clamp-2 leading-[1.45]">
              {event.description}
            </p>

            <div className="space-y-2 mb-6 text-[#8e8da0] text-[14px]">
              <div className="flex items-center gap-2.5">
                <FiCalendar className="text-[#ff4a36] shrink-0" />
                <span>
                  {targetDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiClock className="text-[#ff4a36] shrink-0" />
                <span>
                  {targetDate.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiMapPin className="text-[#ff4a36] shrink-0" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiUsers className="text-[#ff4a36] shrink-0" />
                <span>{event.attendees} Expected Attendees</span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-white font-medium mb-2.5 text-[13px]">
                Event Starts In
              </h3>
              <CountdownTimer targetDate={targetDate} />
            </div>

            <a
              href={event.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#ff4a36] hover:opacity-90 rounded-[100px] font-medium text-white text-[14px] transition-opacity"
            >
              <span>Register Now</span>
              <FiArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#181824] pt-36 pb-20 px-6">
        <div className="max-w-[1200px] mx-auto space-y-6">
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
          <span className="pill-tag inline-block mb-5">Events</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Upcoming <span className="text-[#ff4a36]">Events</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Join us for exciting events, workshops, and conferences.
          </p>
        </motion.div>

        {events.length === 0 ? (
          <div className="text-center py-20 rounded-[20px] bg-[#26253b]">
            <p className="text-[#8e8da0] text-[16px]">
              No upcoming events. Check back soon!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {events.map((event, index) => (
              <EventCard event={event} index={index} key={event._id} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
