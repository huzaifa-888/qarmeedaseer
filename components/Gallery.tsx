import React from "react";

const products = [
  {
    id: 1,
    name: "تركيب مظلات مواقف السيارات",
    image: "i1.jpeg",
  },
  {
    id: 2,
    name: "تصميم وتنفيذ المجالس العربية الفاخرة",
    image: "i2.jpeg",
  },
  {
    id: 3,
    name: "تصميم وتنفيذ الخيام الملكية",
    image: "i3.jpeg",
  },
  {
    id: 4,
    name: "تركيب مظلات مواقف السيارات",
    image: "i4.jpeg",
  },
  {
    id: 5,
    name: "تركيب قرميد الأسطح",
    image: "i5.jpeg",
  },
  {
    id: 6,
    name:" البرجولات الحديثة تركيب",
    image: "i6.jpeg",
  },
  {
    id: 7,
    name: "حواجز حديدية",
    image: "i7.jpeg",
  },
  {
    id: 8,
    name: "تصميم وتنفيذ مشبات النار",
    image: "i8.jpeg",
  },
];

export default function Gallery() {
  return (
    <section className="bg-night py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-4xl font-bold text-sand-pale mb-12">
          منتجاتنا
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <div key={product.id} className="group overflow-hidden rounded-lg">
              <div className="aspect-square overflow-hidden bg-gray-300">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="bg-stone p-4">
                <h3 className="text-sand-pale font-bold text-center">
                  {product.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}