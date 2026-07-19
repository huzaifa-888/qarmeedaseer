export default function About() {
  return (
    <section id="about" className="bg-sand-pale text-stone">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow font-body text-sm font-medium text-clay-dark">
            من نحن
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-night sm:text-4xl">
            فريق متخصص، وخبرة تُبنى عليها الأسطح
          </h2>
        </div>

        <div className="space-y-6 font-body text-base leading-8 text-stone/90">
          <p>
            نحن فريق متخصص في تنفيذ أعمال المظلات والسواتر والديكورات وتركيب
            غرف السندويش بانل بمواصفات عالية وجودة مضمونة، نسعى من خلالها إلى
            توفير حلول متكاملة تجمع بين المتانة والجمال والوظيفة.
          </p>
          <p>
            نمتلك خبرة واسعة في تصميم وتنفيذ مظلات السيارات، الحدائق،
            والمداخل بجميع أنواعها، إضافة إلى السواتر التي توفر الخصوصية
            والحماية بتصاميم أنيقة تتناسب مع مختلف المواقع.
          </p>
          <p>
            نلتزم دائمًا بتقديم أفضل جودة وسرعة في الإنجاز مع الحرص على رضا
            العملاء وتحقيق رؤيتهم بأعلى معايير الإتقان.
          </p>

          <a
            href="/booking"
            className="inline-block rounded-full bg-night px-7 py-3.5 text-sm font-bold text-sand-pale transition hover:bg-clay-dark"
          >
            احجز خدمة
          </a>
        </div>
      </div>
    </section>
  );
}
