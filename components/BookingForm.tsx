"use client";

import { useState, FormEvent } from "react";

const serviceOptions = [
  "تركيب قرميد",
  "مظلات",
  "سواتر",
  "ديكورات",
  "ساندويش بانل",
  "هناجر",
];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(serviceOptions[0]);
  const [notes, setNotes] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = `مرحبًا، أرغب في حجز معاينة.%0Aالاسم: ${name}%0Aالجوال: ${phone}%0Aالخدمة: ${service}%0Aملاحظات: ${notes || "لا يوجد"}`;
    window.open(`https://wa.me/+966559653452?text=${text}`, "_blank");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-white/10 bg-stone/15 p-6 sm:p-8"
    >
      <div>
        <label className="mb-2 block font-body text-sm font-medium text-sand-pale/90">
          الاسم الكامل
        </label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="اسمك"
          className="w-full rounded-xl border border-white/15 bg-night px-4 py-3 font-body text-sm text-sand-pale placeholder:text-sand/40 focus:border-clay-light"
        />
      </div>

      <div>
        <label className="mb-2 block font-body text-sm font-medium text-sand-pale/90">
          رقم الجوال
        </label>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="tel"
          placeholder="05xxxxxxxx"
          className="w-full rounded-xl border border-white/15 bg-night px-4 py-3 font-body text-sm text-sand-pale placeholder:text-sand/40 focus:border-clay-light"
        />
      </div>

      <div>
        <label className="mb-2 block font-body text-sm font-medium text-sand-pale/90">
          نوع الخدمة
        </label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-night px-4 py-3 font-body text-sm text-sand-pale focus:border-clay-light"
        >
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block font-body text-sm font-medium text-sand-pale/90">
          ملاحظات (اختياري)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          placeholder="تفاصيل إضافية عن مشروعك..."
          className="w-full resize-none rounded-xl border border-white/15 bg-night px-4 py-3 font-body text-sm text-sand-pale placeholder:text-sand/40 focus:border-clay-light"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-clay py-3.5 text-sm font-bold text-sand-pale transition hover:bg-clay-light"
      >
        إرسال الحجز عبر واتساب
      </button>
    </form>
  );
}
