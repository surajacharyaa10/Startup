"use client";
import { useState } from "react";
import { meetingsApi, Booking } from "@/app/api/meetings";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiCalendar,
  FiClock,
  FiUser,
  FiInfo,
  FiXCircle,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import Link from "next/link";

export default function TrackBookingPage() {
  const [code, setCode] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setError(null);
    setBooking(null);
    setSuccessMsg(null);

    try {
      const data = await meetingsApi.getBookingByCode(code.trim().toUpperCase());
      setBooking(data);
    } catch (err: any) {
      setError(err.message || "Failed to find booking");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!booking) return;

    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="font-medium text-white">
            Are you sure you want to cancel this booking?
          </p>
          <div className="flex gap-2">
            <button
              onClick={async () => {
                toast.dismiss(t.id);
                setCancelling(true);
                setError(null);
                try {
                  const result = await meetingsApi.cancelBooking(
                    booking.bookingCode
                  );
                  if (result.success) {
                    setBooking(result.data);
                    toast.success("Booking successfully cancelled.");
                  }
                } catch (err: any) {
                  toast.error(err.message || "Failed to cancel booking");
                  setError(err.message || "Failed to cancel booking");
                } finally {
                  setCancelling(false);
                }
              }}
              className="bg-[#ff4a36] text-white px-4 py-1.5 rounded-[100px] text-xs font-medium"
            >
              Yes, Cancel
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="bg-[#181824] text-[#c4c4c8] px-4 py-1.5 rounded-[100px] text-xs font-medium"
            >
              Keep Booking
            </button>
          </div>
        </div>
      ),
      { duration: 6000 }
    );
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-[#181824] text-white";
      case "cancelled":
        return "bg-[#181824] text-[#ff4a36]";
      default:
        return "bg-[#181824] text-[#8e8da0]";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <FiCheckCircle className="w-4 h-4 text-white" />;
      case "cancelled":
        return <FiXCircle className="w-4 h-4 text-[#ff4a36]" />;
      default:
        return <FiAlertCircle className="w-4 h-4 text-[#ff4a36]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#181824] pt-36 pb-20 px-6">
      <div className="max-w-[780px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="pill-tag inline-block mb-5">Manage</span>
          <h1 className="font-display text-[40px] md:text-[56px] font-semibold text-white mb-4 tracking-[-0.02em]">
            Track Your <span className="text-[#ff4a36]">Booking</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px]">
            Enter your unique booking code to view status or cancel.
          </p>
        </motion.div>

        <div className="bg-[#26253b] rounded-[20px] p-6 sm:p-8 mb-8">
          <form
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row gap-3"
          >
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#696f81] w-4 h-4" />
              <input
                type="text"
                placeholder="Enter Booking Code (e.g. AB12CD34)"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-[#181824] rounded-[8px] pl-11 pr-4 py-3.5 text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36] uppercase tracking-widest"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-[#ff4a36] hover:opacity-90 text-white font-medium py-3.5 px-7 rounded-[100px] text-[14px] transition-opacity disabled:opacity-50"
            >
              {loading ? "Searching..." : "Track My Booking"}
            </button>
          </form>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#ff4a36] text-[13px] mt-4 flex items-center gap-2"
            >
              <FiAlertCircle /> {error}
            </motion.p>
          )}

          {successMsg && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white text-[13px] mt-4 flex items-center gap-2"
            >
              <FiCheckCircle /> {successMsg}
            </motion.p>
          )}
        </div>

        <AnimatePresence>
          {booking && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#26253b] rounded-[20px] overflow-hidden"
            >
              <div className="p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div>
                    <p className="text-[#8e8da0] text-[12px] uppercase tracking-wider mb-1">
                      Booking Code
                    </p>
                    <h2 className="font-mono text-[28px] font-semibold text-white tracking-widest">
                      {booking.bookingCode}
                    </h2>
                  </div>
                  <div
                    className={`flex items-center gap-2 px-4 py-2 rounded-[100px] ${getStatusStyles(
                      booking.status
                    )}`}
                  >
                    {getStatusIcon(booking.status)}
                    <span className="font-medium uppercase text-[12px] tracking-wider">
                      {booking.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 bg-[#181824] rounded-[12px] flex items-center justify-center text-[#ff4a36] shrink-0">
                        <FiCalendar className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[#696f81] text-[12px] uppercase tracking-wider mb-0.5">
                          Date
                        </p>
                        <p className="text-white font-medium text-[15px]">
                          {new Date(booking.slotId.date).toLocaleDateString(
                            undefined,
                            {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 bg-[#181824] rounded-[12px] flex items-center justify-center text-[#ff4a36] shrink-0">
                        <FiClock className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[#696f81] text-[12px] uppercase tracking-wider mb-0.5">
                          Time
                        </p>
                        <p className="text-white font-medium text-[15px]">
                          {booking.slotId.startTime} - {booking.slotId.endTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 bg-[#181824] rounded-[12px] flex items-center justify-center text-[#ff4a36] shrink-0">
                        <FiUser className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[#696f81] text-[12px] uppercase tracking-wider mb-0.5">
                          Name
                        </p>
                        <p className="text-white font-medium text-[15px]">
                          {booking.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 bg-[#181824] rounded-[12px] flex items-center justify-center text-white shrink-0">
                        <FiInfo className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[#696f81] text-[12px] uppercase tracking-wider mb-0.5">
                          Meeting Type
                        </p>
                        <p className="text-white font-medium text-[15px]">
                          {booking.meetingType === "physical"
                            ? "In-Person (Physical)"
                            : "Virtual (Online)"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 bg-[#181824] rounded-[12px] flex items-center justify-center text-white shrink-0">
                        <FiInfo className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[#696f81] text-[12px] uppercase tracking-wider mb-0.5">
                          Purpose
                        </p>
                        <p className="text-white font-medium text-[15px]">
                          {booking.purpose}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {booking.status !== "cancelled" && (
                  <div className="mt-10 pt-6 border-t border-[#181824] flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[#8e8da0] text-[13px] max-w-sm">
                      Need to reschedule? Please cancel this booking first and
                      create a new one.
                    </p>
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={cancelling}
                      className="bg-[#181824] hover:bg-[#ff4a36] text-white font-medium py-2.5 px-6 rounded-[100px] text-[14px] transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                      {cancelling ? (
                        "Cancelling..."
                      ) : (
                        <>
                          <FiXCircle /> Cancel Booking
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Link
            href="/book-meeting"
            className="text-[#8e8da0] hover:text-white transition-colors text-[14px] font-medium"
          >
            ← Back to Booking
          </Link>
        </div>
      </div>
    </div>
  );
}
