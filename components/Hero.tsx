import TileRow from "./TileRow";

export default function Hero() {
  return (
    <section id="home" className="relative kiln-glow">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <p className="eyebrow font-body text-sm font-medium text-clay-light">
          خميس مشيط — مدينة عسكري
        </p>

        <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.15] text-sand-pale sm:text-6xl">
          قرميد إسباني وإيطالي، ومظلات تُشكّل واجهة بيتك
        </h1>

        <p className="mt-6 max-w-2xl font-body text-base leading-8 text-sand/85 sm:text-lg">
          نُغطي الأسطح والمظلات بقرميد عالي الجودة وعوازل مضمونة، ونُنفّذ
          المظلات والسواتر والديكورات وغرف الساندويش بانل بدقة تشطيب
          واحترافية تدوم لسنوات.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="https://wa.me/+966559653452"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-clay px-7 py-3.5 text-sm font-bold text-sand-pale shadow-lg shadow-clay/25 transition hover:bg-clay-light sm:text-base"
          >
            تواصل عبر واتساب
          </a>
          <a
            href="tel:00966559653452"
            className="rounded-full border border-sand/30 px-7 py-3.5 text-sm font-bold text-sand-pale transition hover:border-clay-light hover:text-clay-light sm:text-base"
          >
            00966 55 965 3452
          </a>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
          <div>
            <dt className="font-display text-2xl font-extrabold text-clay-light sm:text-3xl">
              ٣ أنواع
            </dt>
            <dd className="mt-1 font-body text-xs text-sand/70 sm:text-sm">
              قرميد إسباني، وطني، إيطالي
            </dd>
          </div>
          <div>
            <dt className="font-display text-2xl font-extrabold text-clay-light sm:text-3xl">
              عزل مضمون
            </dt>
            <dd className="mt-1 font-body text-xs text-sand/70 sm:text-sm">
              حراري وضد الأمطار
            </dd>
          </div>
          <div>
            <dt className="font-display text-2xl font-extrabold text-clay-light sm:text-3xl">
              تشطيب دقيق
            </dt>
            <dd className="mt-1 font-body text-xs text-sand/70 sm:text-sm">
              فريق متخصص وأسعار تنافسية
            </dd>
          </div>
        </dl>
      </div>

      <TileRow color="#8C3B26" backdrop="#1B1713" />
    </section>
  );
}
