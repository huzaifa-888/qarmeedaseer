import {
  Layers,
  Umbrella,
  Fence,
  PaintBucket,
  Warehouse,
  Building2,
} from "lucide-react";
import TileRow from "./TileRow";

const services = [
  {
    icon: Layers,
    title: "تركيب القرميد",
    desc: "قرميد إسباني، وطني، وإيطالي عالي الجودة مع عوازل حرارية ومطرية مضمونة.",
  },
  {
    icon: Umbrella,
    title: "المظلات",
    desc: "مظلات سيارات، حدائق، ومداخل بتصاميم عصرية تجمع بين المتانة والأناقة.",
  },
  {
    icon: Fence,
    title: "السواتر",
    desc: "حلول خصوصية وحماية أنيقة تتناسب مع مختلف المواقع والمساحات.",
  },
  {
    icon: PaintBucket,
    title: "الديكورات",
    desc: "ديكورات داخلية وخارجية بأساليب حديثة تُبرز جمالية المكان.",
  },
  {
    icon: Building2,
    title: "ساندويش بانل",
    desc: "غرف معزولة حراريًا وصوتيًا للمنازل، المزارع، المستودعات، والمكاتب.",
  },
  {
    icon: Warehouse,
    title: "الهناجر",
    desc: "تنفيذ الهناجر بمواصفات عالية تناسب الاستخدامات التجارية والصناعية.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-night">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="eyebrow font-body text-sm font-medium text-clay-light">
          خدماتنا
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold text-sand-pale sm:text-4xl">
          كل ما تحتاجه لواجهة وسطح متكاملين
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-white/10 bg-stone/20 p-7 transition hover:border-clay/50 hover:bg-stone/30"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-clay/15 text-clay-light transition group-hover:bg-clay group-hover:text-sand-pale">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-sand-pale">
                {title}
              </h3>
              <p className="mt-2 font-body text-sm leading-7 text-sand/70">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
      <TileRow color="#D8BE96" backdrop="#1B1713" />
    </section>
  );
}
