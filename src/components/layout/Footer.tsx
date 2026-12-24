"use client";

import {
  ArrowLeft,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Youtube,
} from "lucide-react";

import Link from "next/link";

import { Logo } from "../widgets/logo";

const footerColumns = [
  {
    title: "یادگیری",
    links: [
      { title: "دوره‌های آموزشی", href: "/courses" },
      { title: "دوره‌های پرطرفدار", href: "/courses?sort=popular" },
      { title: "جدیدترین دوره‌ها", href: "/courses?sort=newest" },
      { title: "دسته‌بندی‌ها", href: "/categories" },
      { title: "مسیرهای یادگیری", href: "/learning-paths" },
    ],
  },
  {
    title: "محتوا",
    links: [
      { title: "محتوای آموزشی", href: "/content" },
      { title: "وبلاگ", href: "/blog" },
      { title: "منابع رایگان", href: "/free" },
      { title: "پیشنهادهای ویژه", href: "/offers" },
      { title: "مدرسین", href: "/instructors" },
    ],
  },
  {
    title: "کاربران",
    links: [
      { title: "حساب کاربری", href: "/dashboard" },
      { title: "دوره‌های من", href: "/dashboard/courses" },
      { title: "علاقه‌مندی‌ها", href: "/dashboard/favorites" },
      { title: "پشتیبانی", href: "/under-construction" },
      { title: "سؤالات متداول", href: "/faq" },
    ],
  },
  {
    title: "بعثت محتوا",
    links: [
      { title: "درباره ما", href: "/about" },
      { title: "تماس با ما", href: "/contact" },
      { title: "همکاری با ما", href: "/careers" },
      { title: "قوانین و مقررات", href: "/terms" },
      { title: "حریم خصوصی", href: "/privacy" },
    ],
  },
];

const socialLinks = [
  { title: "گیت‌هاب", href: "#", icon: Github },
  { title: "اینستاگرام", href: "#", icon: Instagram },
  { title: "لینکدین", href: "#", icon: Linkedin },
  { title: "تلگرام", href: "#", icon: Send },
  { title: "یوتیوب", href: "#", icon: Youtube },
];

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="relative mt-16 overflow-hidden bg-[#10152B] text-white pb-[calc(var(--bottom-nav-height)+1.5rem)] md:pb-0"
    >
      <div className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full bg-[#0C89FE]/12 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-48 -left-32 h-[460px] w-[460px] rounded-full bg-[#4A3BD0]/12 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 text-center md:px-8 md:text-right">
        <div className="grid grid-cols-1 gap-12 py-14 md:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)] lg:py-20">
          <div className="max-md:flex max-md:flex-col max-md:items-center">
            <div className="max-w-[390px] max-md:flex max-md:flex-col max-md:items-center">
              <Link
                href="/"
                className="group inline-flex items-center no-underline"
              >
                <Logo light />
              </Link>

              <p className="mt-5 text-sm leading-8 text-white/65 max-md:text-center">
                یک فضای ساده و کاربردی برای پیدا کردن دوره‌ها، منابع آموزشی و
                محتوای دیجیتال مورد نیاز برای یادگیری و رشد حرفه‌ای.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-2 md:justify-start">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <Link
                      key={social.title}
                      aria-label={social.title}
                      href={social.href === "#" ? "/" : social.href}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-0 text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-[#38D9F5]/40 hover:bg-[#0C89FE]/15 hover:text-[#38D9F5]"
                    >
                      <Icon size={17} strokeWidth={1.8} />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-7 space-y-3 max-md:flex max-md:flex-col max-md:items-center">
                <div className="flex items-center justify-center gap-2 text-xs text-white/55 md:justify-start">
                  <Mail size={15} className="shrink-0 text-[#38D9F5]" />
                  support@mohtavaplus.ir
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-white/55 md:justify-start">
                  <MapPin size={15} className="shrink-0 text-[#38D9F5]" />
                  ساخته شده برای یادگیری بهتر
                </div>
              </div>
            </div>
          </div>

          <div className="max-md:w-full">
            <div className="grid grid-cols-2 gap-x-8 gap-y-11 sm:grid-cols-4">
              {footerColumns.map((column) => (
                <div key={column.title} className="max-md:flex max-md:flex-col max-md:items-center">
                  <h2 className="m-0 mb-6 text-[15px] font-extrabold text-white max-md:text-center">
                      {column.title}
                  </h2>

                    <div className="flex w-full flex-col items-center gap-[15px] md:items-start">
                      {column.links.map((link) => (
                        <Link
                          key={link.title}
                          href={link.href}
                          className="group flex w-fit items-center justify-center gap-1.5 text-center text-[13px] leading-6 !text-white/60 no-underline transition-all duration-200 hover:translate-x-[-3px] hover:!text-[#38D9F5] md:justify-start md:text-right"
                        >
                          <span>{link.title}</span>
                          <ArrowLeft
                            size={12}
                            className="opacity-0 transition-all duration-200 group-hover:opacity-100"
                          />
                        </Link>
                      ))}
                    </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-white/10" />

        <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[1.4fr_1fr] sm:items-center">
          <div className="flex flex-wrap items-center justify-center gap-[14px] text-center sm:justify-start sm:gap-5 sm:text-right">
              <span className="text-xs font-medium text-white/50">
                © ۱۴۰۵ بعثت محتوا
              </span>

              <Link
                href="/terms"
                className="text-xs font-medium !text-white/50 no-underline transition-colors hover:!text-[#38D9F5]"
              >
                قوانین و مقررات
              </Link>

              <Link
                href="/privacy"
                className="text-xs font-medium !text-white/50 no-underline transition-colors hover:!text-[#38D9F5]"
              >
                حریم خصوصی
              </Link>
          </div>

          <div className="text-center sm:text-right">
            <div
              className="flex items-center justify-center gap-2 text-xs font-medium text-white/40 sm:justify-end"
            >
              <span>تمام حقوق برای بعثت محتوا محفوظ است</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
