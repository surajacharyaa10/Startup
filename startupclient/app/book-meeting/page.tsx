"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { meetingsApi, MeetingSlot, BookingInput } from "@/app/api/meetings";

function StepPill({ step }: { step: number }) {
  const labels = ["Date", "Time", "Details", "Confirm"];
  return (
    <div className="flex items-center gap-3 mb-8 justify-center">
      {labels.map((label, i) => {
        const active = i <= step - 1;
        return (
          <div key={label} className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-[100px] flex items-center justify-center text-[13px] font-medium transition-colors ${
                active
                  ? "bg-[#ff4a36] text-white"
                  : "bg-[#181824] text-[#8e8da0]"
              }`}
            >
              {i + 1}
            </div>
            <div
              className={`hidden sm:block text-[13px] ${
                active ? "text-white font-medium" : "text-[#696f81]"
              }`}
            >
              {label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function IconChevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BookMeetingPage() {
  const [step, setStep] = useState<
    "date" | "time" | "details" | "confirmation"
  >("date");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const [availableSlots, setAvailableSlots] = useState<MeetingSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<MeetingSlot | null>(null);
  const [formData, setFormData] = useState<Omit<BookingInput, "slotId">>({
    name: "",
    email: "",
    phone: "",
    company: "",
    purpose: "",
    meetingType: "virtual",
  });
  const [loading, setLoading] = useState(false);
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [datesWithSlots, setDatesWithSlots] = useState<Date[]>([]);

  const generateDates = () => {
    const dates: Date[] = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d);
    }
    return dates;
  };

  useEffect(() => {
    const fetchDatesWithSlots = async () => {
      const allDates = generateDates();
      const datesAvailable: Date[] = [];

      for (const d of allDates) {
        try {
          const dateStr = d.toISOString().split("T")[0];
          const slots = await meetingsApi.getSlots(dateStr);
          if (slots.length > 0) datesAvailable.push(d);
        } catch (err) {
          // ignore date errors, continue
        }
      }

      setDatesWithSlots(datesAvailable);
    };

    fetchDatesWithSlots();
  }, []);

  const fetchSlots = async (date: Date) => {
    setLoading(true);
    setError(null);
    try {
      const dateStr = date.toISOString().split("T")[0];
      const slots = await meetingsApi.getSlots(dateStr);
      setAvailableSlots(slots);
    } catch (err: any) {
      setError("Failed to load slots");
    } finally {
      setLoading(false);
    }
  };

  const handleSlotSelect = (slot: MeetingSlot) => {
    setSelectedSlot(slot);
    setStep("details");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await meetingsApi.bookMeeting({
        ...formData,
        slotId: selectedSlot._id,
      });
      setBookingCode(res.bookingCode);
      setStep("confirmation");
      if (selectedDate) await fetchSlots(selectedDate);
    } catch (err: any) {
      setError(err.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d?: Date | null) =>
    d
      ? d.toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      : "—";

  const stepNumber =
    step === "date" ? 1 : step === "time" ? 2 : step === "details" ? 3 : 4;

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[700px] mx-auto mb-10">
          <span className="pill-tag inline-block mb-5">Schedule</span>
          <h1 className="font-display text-[40px] sm:text-[56px] font-semibold leading-[1] tracking-[-0.02em] text-white mb-4">
            Schedule a <span className="text-[#ff4a36]">Meeting</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] leading-[1.45]">
            Pick a convenient date &amp; time — meetings are 30 minutes by default.
            You&apos;ll get an email confirmation after booking.
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <Link
            href="/book-meeting/track"
            className="inline-flex items-center gap-3 px-6 py-2.5 bg-[#26253b] hover:bg-[#302f4b] rounded-[100px] transition-colors text-[14px]"
          >
            <span className="w-2 h-2 bg-[#ff4a36] rounded-full" />
            <span className="text-[#c4c4c8]">
              Already have a booking?{" "}
              <span className="text-white underline decoration-[#ff4a36]">
                Track or Cancel it here
              </span>
            </span>
            <IconChevron />
          </Link>
        </div>

        <div className="bg-[#26253b] rounded-[20px] p-6 sm:p-10">
          <StepPill step={stepNumber} />

          {error && (
            <div className="mb-6 p-3.5 bg-[#ff4a36]/15 text-[#ff4a36] rounded-[12px] text-[14px] text-center">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: date & slots */}
            <div className="space-y-4">
              <div className="bg-[#181824] p-5 rounded-[20px]">
                <h2 className="font-display text-[18px] font-semibold text-white mb-4">
                  Choose a date
                </h2>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
                  {datesWithSlots.length === 0 && (
                    <div className="col-span-full text-[#8e8da0] text-[14px]">
                      Loading available dates...
                    </div>
                  )}
                  {datesWithSlots.map((d) => {
                    const selected =
                      selectedDate?.toDateString() === d.toDateString();
                    return (
                      <button
                        key={d.toDateString()}
                        type="button"
                        onClick={() => {
                          setSelectedDate(d);
                          setStep("time");
                          fetchSlots(d);
                        }}
                        aria-pressed={selected}
                        className={`p-2.5 rounded-[12px] text-center font-medium transition-colors ${
                          selected
                            ? "bg-[#ff4a36] text-white"
                            : "bg-[#26253b] text-[#c4c4c8] hover:text-white"
                        }`}
                      >
                        <div className="text-[11px] opacity-80">
                          {d.toLocaleString(undefined, { weekday: "short" })}
                        </div>
                        <div className="text-[16px] font-semibold">
                          {d.getDate()}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#181824] p-5 rounded-[20px]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-[18px] font-semibold text-white">
                    Available slots
                  </h3>
                  <div className="text-[13px] text-[#8e8da0]">
                    {formatDate(selectedDate)}
                  </div>
                </div>

                {step === "time" && (
                  <div>
                    {loading ? (
                      <div className="text-[#8e8da0] text-[14px]">
                        Loading slots…
                      </div>
                    ) : availableSlots.length === 0 ? (
                      <div className="text-[#8e8da0] text-[14px]">
                        No slots available for this date.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {availableSlots.map((slot) => {
                          const isFull =
                            slot.currentBookings >= slot.maxBookings;
                          return (
                            <button
                              key={slot._id}
                              type="button"
                              onClick={() => !isFull && handleSlotSelect(slot)}
                              disabled={isFull}
                              className={`w-full p-4 rounded-[14px] flex items-center justify-between gap-3 transition-colors ${
                                isFull
                                  ? "bg-[#26253b]/50 text-[#696f81] cursor-not-allowed"
                                  : "bg-[#26253b] text-white hover:bg-[#ff4a36]"
                              }`}
                            >
                              <div className="text-left">
                                <div className="text-[14px] font-medium">
                                  {slot.startTime} — {slot.endTime}
                                </div>
                                <div className="text-[12px] opacity-75">
                                  {slot.currentBookings}/{slot.maxBookings}{" "}
                                  booked
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[13px]">
                                  {isFull ? "Full" : "Select"}
                                </span>
                                <IconChevron />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setStep("date")}
                        className="px-4 py-2 bg-[#26253b] hover:bg-[#302f4b] text-white text-[13px] rounded-[100px]"
                      >
                        Back
                      </button>
                    </div>
                  </div>
                )}
                {step !== "time" && (
                  <div className="text-[14px] text-[#696f81]">
                    Pick a date to see available time slots.
                  </div>
                )}
              </div>
            </div>

            {/* Right: summary / form / confirmation */}
            <div className="bg-[#181824] p-6 rounded-[20px]">
              <div className="mb-5 pb-4 border-b border-[#26253b]">
                <div className="text-[12px] text-[#696f81]">Selected</div>
                <div className="mt-1 text-[14px] font-medium text-white">
                  {formatDate(selectedDate)} ·{" "}
                  {selectedSlot
                    ? `${selectedSlot.startTime} - ${selectedSlot.endTime}`
                    : "No time selected"}
                </div>
              </div>

              {step === "details" && selectedSlot && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    placeholder="Full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    required
                    className="w-full p-3 rounded-[8px] bg-[#26253b] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                  />

                  <input
                    placeholder="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    required
                    className="w-full p-3 rounded-[8px] bg-[#26253b] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="w-full p-3 rounded-[8px] bg-[#26253b] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                    />
                    <input
                      placeholder="Company"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          company: e.target.value,
                        }))
                      }
                      className="w-full p-3 rounded-[8px] bg-[#26253b] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                    />
                  </div>

                  <textarea
                    placeholder="Purpose"
                    rows={3}
                    value={formData.purpose}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, purpose: e.target.value }))
                    }
                    required
                    className="w-full p-3 rounded-[8px] bg-[#26253b] text-white text-[14px] placeholder-[#696f81] focus:outline-none focus:ring-1 focus:ring-[#ff4a36]"
                  />

                  <div>
                    <label className="block text-[12px] font-medium text-[#8e8da0] mb-2">
                      Meeting Mode / Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((p) => ({ ...p, meetingType: "virtual" }))
                        }
                        className={`p-3 rounded-[100px] text-[13px] font-medium transition-colors ${
                          formData.meetingType === "virtual"
                            ? "bg-[#ff4a36] text-white"
                            : "bg-[#26253b] text-[#8e8da0] hover:text-white"
                        }`}
                      >
                        🌐 Virtual (Online)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((p) => ({ ...p, meetingType: "physical" }))
                        }
                        className={`p-3 rounded-[100px] text-[13px] font-medium transition-colors ${
                          formData.meetingType === "physical"
                            ? "bg-[#ff4a36] text-white"
                            : "bg-[#26253b] text-[#8e8da0] hover:text-white"
                        }`}
                      >
                        🏢 In-Person
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-[100px] bg-[#ff4a36] hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-[15px] transition-opacity"
                  >
                    {loading ? "Sending Booking Request..." : "Booking Request"}
                  </button>

                  <div className="text-center text-[13px] text-[#696f81]">
                    We will send a calendar invite to the email provided.
                  </div>
                </form>
              )}

              {step === "confirmation" && bookingCode && (
                <div className="text-center space-y-5 py-4">
                  <span className="pill-tag inline-block text-[#ff4a36]">
                    Pending Confirmation
                  </span>

                  <h2 className="font-display text-[28px] font-semibold text-white">
                    Request Submitted!
                  </h2>

                  <p className="text-[#8e8da0] text-[14px] max-w-md mx-auto leading-[1.45]">
                    Your booking request has been received. Our team will review
                    the request and confirm your meeting slot shortly.
                  </p>

                  <div className="bg-[#26253b] rounded-[16px] p-5 max-w-sm mx-auto space-y-3 text-left text-[14px]">
                    <div className="flex justify-between border-b border-[#181824] pb-2">
                      <span className="text-[#8e8da0]">Booking Code</span>
                      <span className="font-mono text-[#ff4a36] font-semibold">
                        {bookingCode}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-[#181824] pb-2">
                      <span className="text-[#8e8da0]">Meeting Type</span>
                      <span className="text-white font-medium">
                        {formData.meetingType === "physical"
                          ? "In-Person (Physical)"
                          : "Virtual (Online)"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8e8da0]">Status</span>
                      <span className="text-white font-medium">
                        Pending Review
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => window.location.reload()}
                      className="px-6 py-2.5 bg-white text-[#181824] font-medium text-[14px] rounded-[100px] hover:opacity-90 transition-opacity"
                    >
                      Done
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStep("date");
                        setSelectedSlot(null);
                        setBookingCode(null);
                      }}
                      className="px-6 py-2.5 bg-[#26253b] text-white font-medium text-[14px] rounded-[100px] hover:bg-[#302f4b] transition-colors"
                    >
                      Book another
                    </button>
                  </div>
                </div>
              )}

              {step === "date" && (
                <div className="text-[14px] text-[#696f81]">
                  Select a date to begin
                </div>
              )}
              {step === "time" && (
                <div className="text-[14px] text-[#696f81]">
                  Choose a time slot from the left column
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
