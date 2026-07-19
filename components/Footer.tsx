export default function Footer() {
  return (
    <footer className="bg-night">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <span className="font-display text-base font-extrabold text-sand-pale">
            قرميد <span className="text-clay-light">و</span> مظلات
          </span>

          <div className="flex items-center gap-6 font-body text-sm text-sand/70">
            <a href="#home" className="hover:text-clay-light">
              الرئيسية
            </a>
            <a href="#services" className="hover:text-clay-light">
              خدماتنا
            </a>
            <a href="#gallery" className="hover:text-clay-light">
              أعمالنا
            </a>
            <a
              href="https://www.facebook.com/bilawal.ashraf.942"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-clay-light"
            >
              فيسبوك
            </a>
          </div>
        </div>

        <p className="mt-6 text-center font-body text-xs text-sand/40 sm:text-right">
          © {new Date().getFullYear()} Qarmeedasir.com — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
