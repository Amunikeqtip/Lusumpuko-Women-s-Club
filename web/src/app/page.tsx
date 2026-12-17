"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { LWC, lwcUrl } from "../lib/lusumpuko-images";

const discoverCards = [
  {
    title: "Full Menu",
    subtitle: "Explore our rich seasonal selection",
    href: "/menu",
    palette: "from-[#51412d] via-[#7a5c38] to-[#201814]",
    image: lwcUrl(LWC.foodSadzaMeat),
  },
  {
    title: "Cultural Roots",
    subtitle: "The stories, rituals, and ingredients behind every dish",
    href: "/roots",
    palette: "from-[#223825] via-[#708969] to-[#101c12]",
    image: lwcUrl(LWC.foodHarvestBasket),
  },
  {
    title: "Authentic Recipes",
    subtitle: "Traditional methods from Tonga, Ndebele, and Shona kitchens",
    href: "/recipes/homemade-classic-pala",
    palette: "from-[#3b3127] via-[#82684a] to-[#1b1511]",
    image: lwcUrl(LWC.foodMopaneSadza),
  },
  {
    title: "Visual Gallery",
    subtitle: "A warm look into our table, plating, and celebrations",
    href: "/stories",
    palette: "from-[#62411d] via-[#b17d35] to-[#1f1208]",
    image: lwcUrl(LWC.foodBreakfastTray),
  },
];

const testimonials = [
  {
    quote:
      "The Ndebele Pala felt like a homecoming. The depth of flavour was unmatched and deeply comforting.",
    name: "Samuel M.",
    city: "Harare",
  },
  {
    quote:
      "The care in every dish stands out immediately. It felt refined while still honoring tradition.",
    name: "Elena K.",
    city: "Aliwal North",
  },
  {
    quote:
      "Hosting with Lusumbuko felt personal and warm. The food was beautifully presented and truly memorable.",
    name: "Themba Z.",
    city: "Cape Town",
  },
];

const galleryTiles = [
  lwcUrl(LWC.foodSadzaMeat),
  lwcUrl(LWC.foodMopaneSadza),
  lwcUrl(LWC.foodGreensBowl),
  lwcUrl(LWC.foodBreakfastTray),
  lwcUrl(LWC.foodHarvestBasket),
  lwcUrl(LWC.foodPumpkinLeaves),
];

const heroBackgroundStyle = {
  backgroundImage: lwcUrl(LWC.outdoorGroupSign),
  backgroundPosition: "center center",
  backgroundSize: "cover",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.35em] text-[#cb5c22]">
      {children}
    </p>
  );
}

export default function Home() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".home-reveal");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("has-js");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-js");
    };
  }, []);

  return (
    <main className="relative isolate bg-[#f7f0e8] text-[#2f241d]">
      <SiteHeader homeHref="#home" variant="home" />

      <section className="relative isolate overflow-hidden">
        <div
          className="home-hero-background absolute inset-0"
          style={heroBackgroundStyle}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,13,8,0.4)_0%,rgba(23,13,8,0.48)_24%,rgba(23,13,8,0.62)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(231,168,82,0.18),transparent_24%),radial-gradient(circle_at_58%_38%,rgba(111,173,104,0.16),transparent_28%),radial-gradient(circle_at_center,transparent_0%,transparent_38%,rgba(12,7,4,0.32)_72%,rgba(12,7,4,0.68)_100%)]" />

        <div className="relative mx-auto flex min-h-screen w-full max-w-[1400px] flex-col px-4 pb-16 pt-4 sm:px-6 lg:px-10">
          <div
            id="home"
            className="mx-auto flex flex-1 items-center justify-center px-4 pb-20 pt-36 text-center sm:px-8 sm:pt-40 lg:px-12"
          >
            <div className="home-hero-content max-w-4xl text-white">
              <span className="home-hero-item inline-flex rounded-full border border-white/35 bg-white/12 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/90 backdrop-blur">
                Discover the taste of heritage
              </span>
              <h1 className="home-hero-item mt-8 font-[family-name:var(--font-display)] text-4xl leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-8xl">
                Experience the Soul
                <br />
                of Tradition
              </h1>
              <p className="home-hero-item mx-auto mt-6 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
                Journey through the rich flavors of Tonga, Ndebele, and Shona
                culinary arts. Authentic Pala, prepared with ancestral wisdom
                and modern passion.
              </p>
              <div className="home-hero-item mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="/contact"
                  className="rounded-full bg-[#e15d1f] px-8 py-4 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(225,93,31,0.32)] transition hover:bg-[#c74b11]"
                >
                  Share Our Table
                </a>
                <a
                  href="#menu"
                  className="rounded-full border border-white/45 bg-white/12 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/18"
                >
                  Explore Menu
                </a>
                <a
                  href="/donate"
                  className="rounded-full border border-[#f6c177] bg-[#1a120c]/40 px-8 py-4 text-sm font-semibold text-[#f6c177] backdrop-blur transition hover:bg-[#1a120c]/60"
                >
                  Donate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="home-reveal home-reveal-stagger relative z-0 bg-[#fffaf5] px-6 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.8rem] shadow-[0_22px_55px_rgba(55,29,12,0.12)] sm:min-h-[420px]">
            <Image
              src={LWC.womenGroupMural}
              alt="Members of Lusumbuko Women’s Club gathered together"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority={false}
            />
          </div>
          <div className="text-left">
            <SectionLabel>About the club</SectionLabel>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-tight tracking-[-0.03em] text-[#241711] sm:text-5xl">
              Women bringing heritage to the table
            </h2>
            <p className="mt-5 text-base leading-8 text-[#706055]">
              Lusumbuko Women&apos;s Club welcomes visitors to experience the
              food, traditions, and hospitality of Tonga, Ndebele, and Shona
              communities in Victoria Falls.
            </p>
            <p className="mt-4 text-base leading-8 text-[#706055]">
              Through shared meals and cultural exchange, members keep local
              knowledge alive and create opportunities for women in their
              community.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center rounded-full border border-[#d75a1f] px-6 py-3 text-sm font-semibold text-[#d75a1f] transition hover:bg-[#fff1e8]"
            >
              Learn about our story <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        id="table"
        className="relative z-0 overflow-hidden border-y border-[#eadbcf] bg-[linear-gradient(180deg,#2a1810_0%,#1a100c_55%,#140c09_100%)] py-20 text-white"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(215,90,31,0.18),transparent_34%),radial-gradient(circle_at_82%_70%,rgba(224,160,74,0.12),transparent_30%)]" />
        <div className="home-reveal home-reveal-stagger relative mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <div className="mx-auto w-full max-w-[320px]">
            <div
              className="rounded-[1.75rem] p-[3px] shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg,#1a120c 0 7px,#c94b26 7px 14px,#e0a04a 14px 21px,#fff6ec 21px 28px,#3f6b45 28px 35px,#7f4d33 35px 42px)",
              }}
            >
              <div className="overflow-hidden rounded-[calc(1.75rem-3px)] bg-black">
                <video
                  className="aspect-[9/16] h-auto w-full object-cover"
                  poster={LWC.tableExperiencePoster}
                  src={LWC.tableExperienceVideo}
                  controls
                  playsInline
                  muted
                  loop
                  autoPlay
                  preload="metadata"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>

          <div className="max-w-xl lg:pl-4">
            <p className="inline-flex rounded-full border border-white/25 bg-white/8 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#f0c9a8]">
              The experience
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-[0.98] tracking-[-0.03em] sm:text-5xl">
              Guests gather.
              <br />
              <span className="text-[#e8a15a]">Tradition is served.</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-white/78">
              Share traditional food and the stories behind it in Victoria Falls.
              Lusumbuko Women&apos;s Club welcomes guests for a warm, communal
              dining experience.
            </p>
            <ul className="home-reveal-stagger mt-8 space-y-3 text-sm leading-7 text-white/72">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d75a1f]" />
                Traditional dishes served with care and celebration
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a04a]" />
                A setting made for gathering, not rushing
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6fad68]" />
                Come share our table — we would love to host you
              </li>
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-[#d75a1f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#bf4a13]"
              >
                Share Our Table
              </Link>
              <Link
                href="/menu"
                className="rounded-full border border-white/30 bg-white/8 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/14"
              >
                Browse the Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-reveal home-reveal-stagger relative z-0 overflow-hidden bg-[#f2e8dd] py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:px-12">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative mt-10 min-h-[220px] overflow-hidden rounded-[1.5rem] shadow-[0_18px_45px_rgba(55,29,12,0.12)] sm:min-h-[300px]">
              <Image
                src={LWC.womenBlueUniforms}
                alt="Club members standing together"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative min-h-[220px] overflow-hidden rounded-[1.5rem] shadow-[0_18px_45px_rgba(55,29,12,0.12)] sm:min-h-[300px]">
              <Image
                src={LWC.womenGardenMortar}
                alt="Members preparing food with traditional tools"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="max-w-xl">
            <SectionLabel>The women behind the club</SectionLabel>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-tight tracking-[-0.03em] text-[#241711] sm:text-5xl">
              A shared table, shaped by many hands
            </h2>
            <p className="mt-5 text-base leading-8 text-[#706055]">
              The club&apos;s members bring their cooking knowledge, care, and
              hospitality together. Visitors are invited to meet the community
              through its food and traditions.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center rounded-full bg-[#d75a1f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#bf4a13]"
            >
              Meet the club <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="menu" className="relative z-0 py-20">
        <div
          id="discover"
          className="home-reveal home-reveal-stagger mx-auto max-w-6xl px-6 sm:px-8 lg:px-12"
        >
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-[#241711] sm:text-5xl">
              Food, culture &amp; discovery
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#76685c]">
              Explore the menu, learn about the cultural roots behind the food,
              and discover traditional recipes and moments from the club.
            </p>
          </div>

          <div className="home-reveal-stagger mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {discoverCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className={`group relative block min-h-[280px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${card.palette} p-5 text-white shadow-[0_20px_50px_rgba(51,27,9,0.16)] transition duration-500 ease-out motion-safe:hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(51,27,9,0.22)]`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  style={{
                    backgroundImage: card.image,
                  }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,255,255,0.18),transparent_24%),linear-gradient(to_top,rgba(10,7,6,0.78),rgba(10,7,6,0.1))]" />
                <div className="absolute inset-x-5 bottom-5">
                  <p className="font-[family-name:var(--font-display)] text-2xl">
                    {card.title}
                  </p>
                  <p className="mt-2 max-w-[16rem] text-sm leading-6 text-white/82">
                    {card.subtitle}
                  </p>
                  <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 transition motion-safe:group-hover:scale-105">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4 fill-none stroke-current"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-reveal relative z-0 bg-[#fffaf5] py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <SectionLabel>Community impact</SectionLabel>
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-tight tracking-[-0.03em] text-[#241711] sm:text-5xl">
                Good food can bring people together
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-[#706055]">
              The club&apos;s community work includes sharing meals, passing on
              traditional kitchen skills, and supporting local families. Learn
              more about the people and work behind that impact.
            </p>
          </div>
          <div className="home-reveal-stagger mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Meals shared", "Preparing and sharing food with neighbours and families."],
              ["Skills passed on", "Keeping traditional cooking knowledge alive across generations."],
              ["Women-led work", "Creating opportunities through food, culture, and hospitality."],
            ].map(([title, description]) => (
              <article
                key={title}
                className="rounded-[1.5rem] border border-[#efe2d7] bg-white p-6 shadow-[0_16px_38px_rgba(65,34,13,0.05)]"
              >
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#2b1d17]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#706055]">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <Link
            href="/impact"
            className="mt-8 inline-flex items-center text-sm font-semibold text-[#d75a1f] transition hover:text-[#a94215]"
          >
            See our community work <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="relative z-0 py-20">
        <div className="home-reveal home-reveal-stagger mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-start gap-4">
              <svg
                aria-label="Google"
                role="img"
                viewBox="0 0 24 24"
                className="mt-1 h-8 w-8 shrink-0"
              >
                <path fill="#4285F4" d="M23.49 12.27c0-.78-.07-1.53-.2-2.27H12v4.3h6.44c-.28 1.46-1.1 2.7-2.34 3.53v2.9h3.78c2.21-2.04 3.61-5.05 3.61-8.46z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.78-2.9c-1.05.7-2.4 1.12-4.16 1.12-3.2 0-5.92-2.16-6.9-5.08H1.2v3.02C3.18 21.17 7.27 24 12 24z" />
                <path fill="#FBBC05" d="M5.1 14.24A7.2 7.2 0 0 1 4.72 12c0-.78.13-1.53.38-2.24V6.74H1.2A12 12 0 0 0 0 12c0 1.94.46 3.78 1.2 5.26l3.9-3.02z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.94 1.2 15.24 0 12 0 7.27 0 3.18 2.83 1.2 6.74l3.9 3.02c.98-2.92 3.7-5.01 6.9-5.01z" />
              </svg>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-4xl text-[#241711] sm:text-5xl">
                  Guest reviews on Google
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#76685c]">
                  Read what visitors have shared about their experience with
                  Lusumbuko Women&apos;s Club.
                </p>
              </div>
            </div>
            <a
              href="/stories"
              className="rounded-full border border-[#efb293] px-5 py-2 text-sm font-semibold text-[#d75a1f] transition hover:bg-[#fff2ea]"
            >
              Read guest stories
            </a>
          </div>

          <div className="home-reveal-stagger mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <article
                key={testimonial.name}
                className="rounded-2xl border border-[#dadce0] bg-white p-6 shadow-[0_2px_8px_rgba(60,64,67,0.12)] transition duration-300 ease-out motion-safe:hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(60,64,67,0.16)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8f0fe] text-sm font-semibold text-[#1a73e8]">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <div>
                      <p className="font-semibold text-[#202124]">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-[#5f6368]">{testimonial.city}</p>
                    </div>
                  </div>
                  <span className="font-sans text-lg font-bold tracking-tight text-[#4285f4]" aria-hidden="true">
                    G
                  </span>
                </div>
                <div
                  role="img"
                  aria-label="5 out of 5 stars"
                  className="mt-5 text-base tracking-[0.15em] text-[#fbbc04]"
                >
                  ★★★★★
                </div>
                <p className="mt-4 text-sm leading-7 text-[#3c4043]">
                  &quot;{testimonial.quote}&quot;
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-0 border-y border-[#eadbcf] bg-[#fffaf5] py-16">
        <div className="home-reveal home-reveal-stagger mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efc2aa] text-[#d75a1f]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-current"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m4 17 5-5 3 3 3-4 5 6" />
                </svg>
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-[#261813]">
                Photo gallery
              </h2>
            </div>
            <Link href="/stories" className="text-sm font-semibold text-[#d75a1f]">
              More photos and stories ↗
            </Link>
          </div>

          <div className="home-reveal-stagger mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
            {galleryTiles.map((tile, index) => (
              <div
                key={tile}
                className="aspect-square overflow-hidden rounded-[1.2rem] shadow-[0_16px_35px_rgba(48,25,8,0.12)] transition duration-500 ease-out motion-safe:hover:scale-[1.025] hover:shadow-[0_22px_42px_rgba(48,25,8,0.2)]"
                style={{
                  backgroundImage: `${tile}`,
                  backgroundPosition: "center center",
                  backgroundSize: "cover",
                }}
              >
                <div className="h-full w-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.2),transparent_18%),linear-gradient(to_top,rgba(8,5,4,0.22),rgba(8,5,4,0.02))]" />
                <span className="sr-only">Gallery item {index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-reveal relative z-0 overflow-hidden bg-[#2a1810] py-20 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(215,90,31,0.32),transparent_34%),radial-gradient(circle_at_12%_90%,rgba(224,160,74,0.16),transparent_32%)]" />
        <div className="home-reveal-stagger relative mx-auto flex max-w-6xl flex-col gap-8 px-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="max-w-2xl">
            <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.35em] text-[#f2b981]">
              Support the club
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-tight sm:text-5xl">
              Help keep culture and opportunity growing
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/80">
              Your support helps Lusumbuko Women&apos;s Club continue its heritage
              cooking, community gatherings, and opportunities for local women.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/donate"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#e15d1f] px-6 text-sm font-semibold text-white transition hover:bg-[#c74b11]"
            >
              Support the club
            </Link>
            <Link
              href="/impact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              See the impact
            </Link>
          </div>
        </div>
      </section>

      <section className="home-reveal relative z-0 bg-[#f2e8dd] py-20">
        <div className="home-reveal-stagger mx-auto grid max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-12">
          <div>
            <SectionLabel>Plan your visit</SectionLabel>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-tight tracking-[-0.03em] text-[#241711] sm:text-5xl">
              We&apos;d love to welcome you
            </h2>
            <p className="mt-5 text-base leading-8 text-[#706055]">
              Find Lusumbuko Women&apos;s Club in Victoria Falls. Contact the club
              to arrange a visit or gathering and confirm availability before
              you travel.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Victoria+Falls+Sawanga+Mall"
              target="_blank"
              rel="noreferrer"
              className="rounded-[1.4rem] border border-[#e8d8ca] bg-white p-6 transition hover:shadow-[0_18px_40px_rgba(65,34,13,0.1)] motion-safe:hover:-translate-y-1"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a08675]">
                Location
              </span>
              <span className="mt-3 block font-[family-name:var(--font-display)] text-2xl text-[#241711]">
                Victoria Falls
              </span>
              <span className="mt-2 block text-sm text-[#706055]">
                Zimbabwe · Get directions →
              </span>
            </a>
            <a
              href="tel:+263772898470"
              className="rounded-[1.4rem] border border-[#e8d8ca] bg-white p-6 transition hover:shadow-[0_18px_40px_rgba(65,34,13,0.1)] motion-safe:hover:-translate-y-1"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a08675]">
                Call to plan a visit
              </span>
              <span className="mt-3 block font-[family-name:var(--font-display)] text-2xl text-[#241711]">
                +263 772 898 470
              </span>
              <span className="mt-2 block text-sm text-[#706055]">
                Listed hours: 10:00 AM–9:00 PM
              </span>
            </a>
            <a
              href="mailto:info@lusumpuko.com?subject=Plan%20a%20visit"
              className="sm:col-span-2 rounded-[1.4rem] border border-[#e8d8ca] bg-white p-6 text-sm font-semibold text-[#d75a1f] transition hover:bg-[#fffaf5]"
            >
              Email info@lusumpuko.com to arrange a visit →
            </a>
          </div>
        </div>
      </section>

      <div className="home-reveal">
        <SiteFooter id="footer" showSocialIcons />
      </div>
    </main>
  );
}
