import React from "react";
import { Facebook, Instagram } from "lucide-react";

const TikTokIcon = () =>
  React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: 32,
    height: 32,
    viewBox: "0 0 24 24",
    fill: "white",
  }, React.createElement("path", {
    d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.1 1.82 2.89 2.89 0 0 1 5.1-1.82V9.4a6.84 6.84 0 0 0 6.01 3.86v-3.5a4.58 4.58 0 0 1-.6-.05z"
  }));

export default function Contact() {
  return React.createElement(
    "section",
    { id: "contact", className: "bg-clay-dark py-20" },
    React.createElement(
      "div",
      { className: "mx-auto max-w-6xl px-5" },
      React.createElement(
        "h2",
        { className: "text-sand-pale text-4xl font-bold" },
        "تواصل معنا"
      ),
      React.createElement(
        "div",
        { className: "mt-8 space-y-4" },
        React.createElement(
          "a",
          {
            href: "tel:00966559653452",
            className: "block text-sand-pale text-lg hover:text-sand",
          },
          "☎️ 00966 55 965 3452"
        ),
        React.createElement(
          "a",
          {
            href: "mailto:info@Qarmeedasir.com",
            className: "block text-sand-pale text-lg hover:text-sand",
          },
          "📧 info@Qarmeedasir.com"
        ),
        React.createElement(
          "a",
          {
            href: "https://maps.app.goo.gl/X6KgzcP9gS2h4msaA",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "block text-sand-pale text-lg hover:text-sand",
          },
          "📍 خميس مشيط"
        )
      ),
      React.createElement(
        "div",
        { className: "mt-12" },
        React.createElement(
          "h3",
          { className: "text-sand-pale text-2xl font-bold mb-6" },
          "تابعنا على وسائل التواصل"
        ),
        React.createElement(
          "div",
          { className: "flex gap-6 flex-wrap" },
          React.createElement(
            "a",
            {
              href: "https://www.facebook.com/share/18aG2s466m/?mibextid=wwXIfr",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-white hover:text-sand transition transform hover:scale-110",
              title: "Facebook",
            },
            React.createElement(Facebook, { size: 32, color: "white", fill: "white" })
          ),
          React.createElement(
            "a",
            {
              href: "https://www.instagram.com/bali_gujjar_0?utm_source=qr",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-white hover:text-sand transition transform hover:scale-110",
              title: "Instagram",
            },
            React.createElement(Instagram, { size: 32, color: "white", fill: "white" })
          ),
          React.createElement(
            "a",
            {
              href: "https://vt.tiktok.com/ZSXuLXasE/",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-white hover:text-sand transition transform hover:scale-110",
              title: "TikTok",
            },
            React.createElement(TikTokIcon)
          )
        )
      )
    )
  );
}