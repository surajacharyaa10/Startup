"use client";
import { useState, useEffect } from "react";
import {
  meetingsApi,
  MeetingSlot,
  Booking,
  BookingInput,
} from "../../api/meetings";
import { toast } from "react-hot-toast";

type Step = "date" | "time" | "details" | "confirmation";

export default function BookMeeting() {
  const [step, setStep] = useState<Step>("date");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [availableSlots, setAvailableSlots] = useState<MeetingSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<MeetingSlot | null>(null);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userBookings, setUserBookings] = useState<Booking[]>([]);
  const [formData, setFormData] = useState<Omit<BookingInput, "slotId">>({
    name: "",
    email: "",
    phone: "",
    company: "",
    purpose: "",
  });
  const [loading, setLoading] = useState(false);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingCode, setBookingCode] = useState<string | null>(null);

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
    if (selectedDate) fetchSlots(selectedDate);
  }, [selectedDate]);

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

  const fetchUserBookings = async () => {
    if (!userEmail) return setUserBookings([]);
    setLoadingBookings(true);
    setError(null);
    try {
      const bookings = await meetingsApi.getUserBookings(userEmail);
      let filtered = bookings;
      if (userName)
        filtered = filtered.filter((b) =>
          b.name.toLowerCase().includes(userName.toLowerCase())
        );
      if (userPhone)
        filtered = filtered.filter((b) => (b.phone || "").includes(userPhone));
      setUserBookings(filtered);
    } catch (err: any) {
      setError("Failed to load bookings");
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleSlotSelect = (slot: MeetingSlot) => {
    setSelectedSlot(slot);
    setStep("details");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    setLoading(true);
    setError(null);
    try {
      const res = await meetingsApi.bookMeeting({
        ...formData,
        slotId: selectedSlot._id,
      });
      setBookingCode(res.bookingCode);
      setStep("confirmation");
      await fetchUserBookings();
      if (selectedDate) await fetchSlots(selectedDate);
    } catch (err: any) {
      setError(err.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (code: string) => {
    const booking = userBookings.find((b) => b.bookingCode === code);
    if (!booking) return;

    const slotObj: any =
      typeof booking.slotId === "string" ? null : booking.slotId;
    const slotDateStr = slotObj?.date || booking.createdAt;
    const startTime = slotObj?.startTime || "00:00";
    const meetingDate = new Date(slotDateStr);
    const [hh, mm] = startTime.split(":").map((s: string) => parseInt(s) || 0);
    meetingDate.setHours(hh, mm, 0, 0);
    const msUntil = meetingDate.getTime() - Date.now();
    if (msUntil <= 24 * 60 * 60 * 1000) {
      setError("Cannot cancel booking within 24 hours of meeting");
      return;
    }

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
                setLoading(true);
                setError(null);
                try {
                  await meetingsApi.cancelBooking(code);
                  toast.success("Booking successfully cancelled.");
                  await fetchUserBookings();
                  if (selectedDate) await fetchSlots(selectedDate);
                } catch (err: any) {
                  toast.error(err.message || "Failed to cancel booking");
                  setError("Failed to cancel booking");
                } finally {
                  setLoading(false);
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

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20 px-6">
      <div className="max-w-[1000px] mx-auto">
        <h1 className="font-display text-[40px] font-semibold text-white mb-6 tracking-[-0.02em]">
          Book a <span className="text-[#ff4a36]">Meeting</span>
        </h1>

        {error && (
          <div className="mb-6 p-4 bg-[#26253b] text-[#ff4a36] rounded-[12px] text-[14px]">
            {error}
          </div>
        )}

        {/* User Booking Search */}
        <div className="mb-8 p-6 bg-[#26253b] rounded-[20px] space-y-4">
          <h2 className="font-display text-[20px] font-semibold text-white">
            View Your Bookings
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              placeholder="Name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
            />
            <input
              placeholder="Email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              className="p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
            />
            <input
              placeholder="Phone"
              value={userPhone}
              onChange={(e) => setUserPhone(e.target.value)}
              className="p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
            />
            <button
              type="button"
              onClick={fetchUserBookings}
              className="px-5 py-3 bg-[#ff4a36] text-white rounded-[100px] text-[14px] font-medium"
              disabled={loadingBookings}
            >
              {loadingBookings ? "Loading..." : "Load Bookings"}
            </button>
          </div>

          {userBookings.length > 0 ? (
            <div className="mt-4 space-y-2">
              {userBookings.map((b) => {
                const slotObj: any =
                  typeof b.slotId === "string" ? null : b.slotId;
                const startTime = slotObj?.startTime || "00:00";
                const endTime = slotObj?.endTime || "00:00";
                const dateStr = slotObj?.date || b.createdAt;
                const meetingDate = new Date(dateStr);
                const [hh, mm] = startTime
                  .split(":")
                  .map((s: string) => parseInt(s) || 0);
                meetingDate.setHours(hh, mm, 0, 0);
                const canCancel =
                  meetingDate.getTime() - Date.now() > 24 * 60 * 60 * 1000;

                return (
                  <div
                    key={b._id}
                    className="flex justify-between items-center p-4 bg-[#181824] rounded-[14px]"
                  >
                    <div>
                      <p className="text-white text-[14px]">
                        <strong>{b.name}</strong> — {startTime} - {endTime} on{" "}
                        {meetingDate.toDateString()}
                      </p>
                      <p className="text-[12px] text-[#8e8da0]">
                        Status: {b.status}
                      </p>
                    </div>
                    {b.status !== "cancelled" && (
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(b.bookingCode)}
                        disabled={!canCancel}
                        className={`px-4 py-1.5 rounded-[100px] text-white text-[13px] ${
                          canCancel
                            ? "bg-[#ff4a36]"
                            : "bg-[#26253b] text-[#696f81] cursor-not-allowed"
                        }`}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-[#696f81] text-[14px] mt-2">No bookings found</p>
          )}
        </div>

        <div className="bg-[#26253b] rounded-[20px] p-8">
          {step === "date" && (
            <div>
              <h2 className="font-display text-[20px] font-semibold text-white mb-4">
                Select Date
              </h2>
              <div className="grid grid-cols-7 gap-2.5">
                {generateDates().map((d) => (
                  <button
                    key={d.toDateString()}
                    type="button"
                    onClick={() => {
                      setSelectedDate(d);
                      setStep("time");
                    }}
                    className={`p-3 rounded-[12px] text-[14px] font-medium ${
                      selectedDate?.toDateString() === d.toDateString()
                        ? "bg-[#ff4a36] text-white"
                        : "bg-[#181824] text-white hover:bg-[#1e1e2e]"
                    }`}
                  >
                    {d.getDate()}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "time" && selectedDate && (
            <div>
              <h2 className="font-display text-[20px] font-semibold text-white mb-4">
                Select Time Slot
              </h2>
              {loading ? (
                <p className="text-[#8e8da0]">Loading...</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {availableSlots.map((slot) => {
                    const bookedByUser = userBookings.some(
                      (b) =>
                        (typeof b.slotId === "string"
                          ? b.slotId
                          : (b.slotId as any)?._id) === slot._id &&
                        b.status !== "cancelled"
                    );
                    const isFull =
                      slot.currentBookings >= slot.maxBookings && !bookedByUser;

                    return (
                      <button
                        key={slot._id}
                        type="button"
                        disabled={isFull}
                        onClick={() => handleSlotSelect(slot)}
                        className={`p-3 rounded-[14px] text-[14px] font-medium ${
                          bookedByUser
                            ? "bg-[#ff4a36] text-white"
                            : isFull
                              ? "bg-[#181824]/50 text-[#696f81] cursor-not-allowed"
                              : "bg-[#181824] text-white hover:bg-[#ff4a36]"
                        }`}
                      >
                        {slot.startTime} ({slot.currentBookings}/
                        {slot.maxBookings})
                      </button>
                    );
                  })}
                </div>
              )}
              <button
                type="button"
                onClick={() => setStep("date")}
                className="mt-5 px-5 py-2 bg-[#181824] text-white rounded-[100px] text-[14px]"
              >
                Back
              </button>
            </div>
          )}

          {step === "details" && selectedSlot && (
            <div>
              <h2 className="font-display text-[20px] font-semibold text-white mb-4">
                Enter Details
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      company: e.target.value,
                    }))
                  }
                  className="w-full p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
                />
                <textarea
                  name="purpose"
                  placeholder="Purpose"
                  value={formData.purpose}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      purpose: e.target.value,
                    }))
                  }
                  className="w-full p-3 rounded-[8px] bg-[#181824] text-white text-[14px] placeholder-[#696f81]"
                  required
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-7 py-3 bg-[#ff4a36] hover:opacity-90 disabled:opacity-60 text-white rounded-[100px] font-medium text-[15px]"
                >
                  {loading ? "Sending Booking Request..." : "Booking Request"}
                </button>
              </form>
            </div>
          )}

          {step === "confirmation" && bookingCode && (
            <div className="p-6 bg-[#181824] rounded-[16px] text-white space-y-2">
              <h2 className="font-display font-semibold text-[22px]">
                Booking Confirmed!
              </h2>
              <p className="text-[#c4c4c8] text-[14px]">Code: {bookingCode}</p>
              <p className="text-[#c4c4c8] text-[14px]">
                Slot: {selectedSlot?.startTime} - {selectedSlot?.endTime} on{" "}
                {selectedDate?.toDateString()}
              </p>
              <p className="text-[#c4c4c8] text-[14px]">
                Name: {formData.name}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-3 px-6 py-2 bg-[#ff4a36] text-white rounded-[100px] text-[14px] font-medium"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
