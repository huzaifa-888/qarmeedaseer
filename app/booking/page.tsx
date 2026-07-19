import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import BookingForm from "@/components/BookingForm";
import TileRow from "@/components/TileRow";

export const metadata: Metadata = {
  title: "احجز خدمة | Qarmeedasir.com",
  description: "احجز معاينة لخدمات القرميد، المظلات، السواتر والديكورات.",
};

export default function BookingPage() {
  return (
    <>
      <Header />
      <main className="kiln-glow">
        <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="eyebrow font-body text-sm font-medium text-clay-light">
            حجز موعد
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-sand-pale sm:text-4xl">
            احجز معاينة لمشروعك
          </h1>
          <p className="mt-4 max-w-xl font-body text-base leading-8 text-sand/75">
            عبّئ البيانات التالية وسنتواصل معك عبر واتساب لتحديد موعد المعاينة
            وتقديم عرض السعر المناسب.
          </p>

          <div className="mt-10">
            <BookingForm />
          </div>
        </section>
      </main>
      <TileRow color="#8C3B26" backdrop="#1B1713" />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
