import Image from "next/image";
import type { ReactNode } from "react";

const LOGO_SRC = "/logo.png";

const TALABAT_LINK = "[PASTE_TALABAT_LINK]";
const WHATSAPP_LINK = "[PASTE_WHATSAPP_LINK]";
const GOOGLE_MAPS_LINK = "[PASTE_GOOGLE_MAPS_LINK]";
const INSTAGRAM_LINK = "[PASTE_INSTAGRAM_LINK]";
const PHONE_NUMBER = "[PASTE_PHONE_NUMBER]";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Catering", href: "#catering" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const dishes = [
  {
    name: "Chicken Majboos",
    category: "Rice Dishes",
    description: "Traditional rice dish served with flavorful chicken and spices.",
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Chicken Biryani",
    category: "Rice Dishes",
    description: "Fragrant biryani rice prepared with chicken and rich spices.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Meat Majbos",
    category: "Traditional",
    description: "A popular traditional meat rice dish with deep flavor.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Madroba Grape Leaves",
    category: "Traditional",
    description: "Grape leaves prepared with rice, spices, and traditional taste.",
    image:
      "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Hamour Fish Majboos",
    category: "Seafood",
    description: "Majboos rice served with Hamour fish.",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Harees Beef",
    category: "Meat Meals",
    description: "Traditional slow-cooked beef and wheat dish.",
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Green Salad",
    category: "Salads",
    description: "Fresh salad side dish with crisp seasonal vegetables.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Rob and Cucumber",
    category: "Side Items",
    description: "Refreshing yogurt and cucumber side dish.",
    image:
      "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=1000&q=80",
  },
];

const categories = [
  ["Chicken Meals", "Grilled, fried, and traditional chicken preparations."],
  ["Meat Meals", "Tender lamb and beef dishes with rich flavors."],
  ["Fish Meals", "Fresh seafood meals inspired by the Arabian Gulf."],
  ["Salona", "Hearty traditional stews and sauces."],
  ["Al Noukhatha Trays", "Catering trays for groups and events."],
  ["Cold & Hot Appetizers", "Starters and mezze to begin your meal."],
  ["Mix Seafood", "Mixed platters of premium seafood."],
  ["Salads", "Fresh, crisp salads to complement your meal."],
  ["Side Items", "Yogurt, pickles, bread, and more."],
  ["Desserts", "Traditional sweets to end on a high note."],
  ["Drinks", "Juices, soft drinks, and refreshing beverages."],
];

const galleryImages = [
  {
    title: "Aromatic Biryani",
    src: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Chicken Grills",
    src: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Seafood Meal",
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Catering Food Trays",
    src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Fresh Salad",
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Grilled Meat",
    src: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function Home() {
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Al Noukhatha Kitchen",
    image: LOGO_SRC,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bani Hajar",
      addressCountry: "QA",
    },
    servesCuisine: ["Indian", "Grills", "Traditional Food", "Seafood"],
    telephone: PHONE_NUMBER,
    url: "https://example.com",
    sameAs: [TALABAT_LINK, INSTAGRAM_LINK],
    acceptsReservations: true,
  };

  return (
    <main className="min-h-screen bg-[#FFF8EF] text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(restaurantSchema),
        }}
      />

      <Header />

      <section
        id="home"
        className="relative overflow-hidden bg-[#111111] px-6 py-24 text-white md:px-12 lg:px-20 lg:py-32"
      >
        <div className="absolute inset-0 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=1800&q=80"
            alt="Traditional rice meal background"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-[#111111]/50" />
        <div className="absolute -right-20 top-20 h-80 w-80 rounded-full border border-[#F7941D]/20" />
        <div className="absolute -right-8 top-32 h-48 w-48 rounded-full border border-[#F7941D]/20" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-8">
              <BrandLogo size="large" />
            </div>

            <p className="mb-5 inline-flex rounded-full border border-[#F7941D]/50 bg-[#F7941D]/15 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#F7941D]">
              Bani Hajar, Qatar
            </p>

            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Authentic Taste of{" "}
              <span className="text-[#F7941D]">Tradition</span> in Qatar
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-200 md:text-xl">
              Enjoy freshly prepared majboos, biryani, grills, seafood meals,
              traditional dishes, and catering trays from Al Noukhatha Kitchen.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={TALABAT_LINK}
                className="rounded-full bg-[#F7941D] px-8 py-4 text-center font-black text-white shadow-xl shadow-orange-950/30 transition hover:scale-[1.02] hover:bg-[#e98612]"
              >
                Order on Talabat
              </a>

              <a
                href={WHATSAPP_LINK}
                className="rounded-full border border-emerald-500 px-8 py-4 text-center font-black text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
              >
                WhatsApp Order
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              {[
                "Indian & Grills",
                "Very Good on Talabat",
                "Catering & Event Orders",
                "Fresh Daily Meals",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-zinc-100"
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <FoodImage
              src="https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1200&q=80"
              alt="Chicken majboos"
              className="h-[320px] rounded-3xl border border-white/10 bg-white/10 shadow-2xl md:h-[420px]"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            <div className="absolute -bottom-8 left-6 flex items-center gap-4 rounded-2xl border border-[#F7941D]/40 bg-[#111111] p-5 shadow-2xl">
              <LogoOnly size="small" />
              <div>
                <h3 className="text-xl font-black text-[#F7941D]">
                  Chicken Majboos
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  Traditional Qatari Rice Dish
                </p>
                <p className="mt-2 text-sm text-[#F7941D]">
                  ★★★★★ Very Good
                </p>
              </div>
            </div>

            <div className="absolute -right-4 top-[-18px] rounded-2xl bg-[#F7941D] px-4 py-3 text-sm font-black text-white shadow-xl">
              Fresh
              <br />
              Daily
            </div>
          </div>
        </div>
      </section>

      <Section id="about" eyebrow="Our Story" title="About Al Noukhatha Kitchen">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="max-w-2xl text-lg leading-8 text-zinc-700">
              Al Noukhatha Kitchen serves flavorful traditional meals in Qatar,
              offering rice dishes, grills, seafood meals, chicken meals, meat
              meals, salona, trays, appetizers, salads, desserts, and drinks. The
              restaurant is known for generous portions, fresh preparation, and
              authentic taste for individuals, families, and event orders.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-[#F7941D]" />

            <div className="mt-8 flex flex-wrap gap-5 text-sm font-bold text-zinc-700">
              <span>● Bani Hajar, Qatar</span>
              <span>● Traditional & Indian Cuisine</span>
              <span>● Catering Available</span>
            </div>
          </div>

          <div className="relative">
            <FoodImage
              src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80"
              alt="Catering food table"
              className="h-[360px] rounded-3xl shadow-xl"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            <div className="absolute -bottom-6 right-8 flex items-center gap-4 rounded-2xl bg-[#111111] p-6 text-white shadow-xl">
              <LogoOnly size="small" />
              <div>
                <p className="text-3xl font-black text-[#F7941D]">1000+</p>
                <p className="text-sm text-zinc-300">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "Freshly Prepared Meals",
              "Every dish is prepared fresh daily using quality ingredients and authentic spices.",
            ],
            [
              "Traditional Taste",
              "Recipes rooted in generations of culinary heritage, honoring every flavor.",
            ],
            [
              "Family & Group Orders",
              "Perfect for gatherings, majlis, and large group meals with generous portions.",
            ],
            [
              "Available on Talabat",
              "Order conveniently through Talabat with fast delivery across the area.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-3xl border border-orange-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50">
                <Image
                  src={LOGO_SRC}
                  alt="Al Noukhatha Kitchen logo"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </div>
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-zinc-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="menu" eyebrow="Our Best" title="Popular Dishes" centered>
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-zinc-700">
          Crafted with care from the finest ingredients and authentic recipes.
        </p>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {dishes.map((dish) => (
            <article
              key={dish.name}
              className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative">
                <FoodImage
                  src={dish.image}
                  alt={dish.name}
                  className="h-56"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  imageClassName="transition duration-500 hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#F7941D] px-4 py-2 text-xs font-black text-white">
                  {dish.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-black">{dish.name}</h3>
                <p className="mt-3 min-h-16 leading-7 text-zinc-600">
                  {dish.description}
                </p>
                <a
                  href={TALABAT_LINK}
                  className="mt-6 block rounded-xl border border-[#F7941D]/30 px-5 py-3 text-center font-black text-[#F7941D] transition hover:bg-[#F7941D] hover:text-white"
                >
                  Order Now
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section className="bg-[#1F1F1F] px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-6 flex justify-center">
            <LogoOnly size="medium" />
          </div>

          <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#F7941D]">
            What We Serve
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Explore Our Menu
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            From traditional rice dishes to fresh seafood and catering trays —
            something for every occasion.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map(([title, description]) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-[#111111] p-7 transition hover:-translate-y-1 hover:border-[#F7941D] hover:bg-[#2a2118]"
              >
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white">
                  <Image
                    src={LOGO_SRC}
                    alt="Al Noukhatha Kitchen logo"
                    width={36}
                    height={36}
                    className="h-9 w-9 object-contain"
                  />
                </div>
                <h3 className="font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section
        id="catering"
        eyebrow="Events & Groups"
        title="Catering & Event Food Orders"
        centered
      >
        <p className="mx-auto mb-14 max-w-3xl text-center text-lg leading-8 text-zinc-700">
          Planning a family gathering, majlis, office meal, party, or special
          event? Al Noukhatha Kitchen can prepare traditional meals, trays, and
          group food orders for your occasion.
        </p>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <FoodImage
              src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80"
              alt="Catering event food"
              className="h-[390px] rounded-3xl shadow-xl"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            <ul className="mt-8 space-y-4 text-lg text-zinc-700">
              {[
                "Suitable for family gatherings and majlis",
                "Suitable for office meals and corporate events",
                "Traditional trays and group orders",
                "Flexible menu based on your preference",
                "WhatsApp enquiry support available",
              ].map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </div>

          <form className="rounded-3xl bg-white p-8 shadow-xl">
            <div className="mb-8 flex items-center gap-4">
              <LogoOnly size="small" />
              <h3 className="text-2xl font-black">
                Request a Catering Quote
              </h3>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Input label="Full Name" placeholder="Your name" />
              <Input label="Phone Number" placeholder="+974 xxxx xxxx" />
              <Input label="Event Date" type="date" />
              <Input label="Number of Guests" placeholder="e.g. 50" />
            </div>

            <div className="mt-5">
              <Input
                label="Food Type / Menu Preference"
                placeholder="e.g. Majboos trays, Biryani, Mixed grills"
              />
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block font-bold">
                Additional Message
              </span>
              <textarea
                rows={5}
                placeholder="Any special requirements..."
                className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none transition focus:border-[#F7941D]"
              />
            </label>

            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-[#F7941D] px-6 py-4 font-black text-white transition hover:bg-[#e98612]"
            >
              Request Catering Quote
            </button>

            <a
              href={WHATSAPP_LINK}
              className="mt-4 block rounded-xl border border-emerald-500 px-6 py-4 text-center font-black text-emerald-600 transition hover:bg-emerald-500 hover:text-white"
            >
              Send Catering Enquiry on WhatsApp
            </a>
          </form>
        </div>
      </Section>

      <Section
        id="gallery"
        eyebrow="A Feast For The Eyes"
        title="Food Gallery"
        centered
      >
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-zinc-700">
          Every dish tells a story — crafted with tradition, served with pride.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <div
              key={image.title}
              className={`group relative overflow-hidden rounded-3xl shadow-md ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <FoodImage
                src={image.src}
                alt={image.title}
                className={index === 0 ? "h-[360px] md:h-[580px]" : "h-[280px]"}
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 66vw"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                imageClassName="transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-black text-white">
                {image.title}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="reviews"
        eyebrow="What Customers Say"
        title="Loved by Customers"
        centered
      >
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-zinc-700">
          Our guests keep coming back — and that says everything.
        </p>

        <div className="mb-14 grid gap-5 md:grid-cols-5">
          {[
            "Very Good on Talabat",
            "1000+ Customer Reviews",
            "Popular Traditional Dishes",
            "Family & Event Friendly",
            "Fresh Daily Meals",
          ].map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-orange-100 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50">
                <Image
                  src={LOGO_SRC}
                  alt="Al Noukhatha Kitchen logo"
                  width={34}
                  height={34}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <h3 className="mt-3 font-black">{item}</h3>
            </div>
          ))}
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {[
            "Fresh food, generous portions, and traditional taste. Exactly what we were looking for our family gathering.",
            "Perfect for family meals and group orders. The catering trays were beautifully packed and everything arrived hot and fresh.",
            "Easy to order and great variety on the menu. The chicken majboos was outstanding — reminded me of home-cooked food.",
          ].map((quote) => (
            <div
              key={quote}
              className="rounded-3xl border border-orange-100 bg-white p-8 shadow-sm"
            >
              <p className="text-[#F7941D]">★★★★★</p>
              <p className="mt-5 text-lg italic leading-8">“{quote}”</p>
              <p className="mt-6 border-t border-orange-100 pt-5 text-sm text-zinc-500">
                Verified Talabat Customer — Demo Review
              </p>
            </div>
          ))}
        </div>
      </Section>

      <section
        id="contact"
        className="bg-[#1F1F1F] px-6 py-24 text-white md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-6 flex justify-center">
            <BrandLogo size="large" centered />
          </div>

          <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#F7941D]">
            Find Us
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Visit or Order From Al Noukhatha Kitchen
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            We are conveniently located in Bani Hajar, Qatar. Order online or
            visit us directly.
          </p>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#111111] p-8 text-left">
              <ContactItem title="Location" text="Bani Hajar, Qatar" />
              <ContactItem title="Phone / WhatsApp" text={PHONE_NUMBER} />
              <ContactItem title="Opening Hours" text="[PASTE_OPENING_HOURS]" />
              <ContactItem title="Instagram" text="[PASTE_INSTAGRAM_LINK]" />

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={TALABAT_LINK}
                  className="rounded-xl bg-[#F7941D] px-6 py-4 text-center font-black text-white"
                >
                  Order on Talabat
                </a>

                <a
                  href={WHATSAPP_LINK}
                  className="rounded-xl border border-emerald-500 px-6 py-4 text-center font-black text-emerald-400"
                >
                  WhatsApp Order
                </a>

                <a
                  href={GOOGLE_MAPS_LINK}
                  className="rounded-xl border border-white/20 px-6 py-4 text-center font-black"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-8">
              <div className="absolute inset-0 opacity-15">
                <Image
                  src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
                  alt="Map style background"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="relative text-center">
                <div className="mb-6 flex justify-center">
                  <LogoOnly size="large" />
                </div>

                <h3 className="text-2xl font-black">Al Noukhatha Kitchen</h3>
                <p className="mt-2 text-zinc-400">Bani Hajar, Qatar</p>

                <a
                  href={GOOGLE_MAPS_LINK}
                  className="mt-8 inline-block rounded-full bg-[#F7941D] px-8 py-4 font-black text-white"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <a
        href={WHATSAPP_LINK}
        aria-label="Order on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-white p-2 shadow-2xl shadow-emerald-900/40 transition hover:scale-110"
      >
        <Image
          src={LOGO_SRC}
          alt="Al Noukhatha Kitchen logo"
          width={56}
          height={56}
          className="h-full w-full object-contain"
        />
      </a>
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/95 px-6 py-4 backdrop-blur md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#home" className="flex items-center gap-3 text-white">
          <BrandLogo size="medium" />
        </a>

        <nav className="hidden items-center gap-8 text-sm font-bold text-zinc-300 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-[#F7941D]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden gap-3 md:flex">
          <a
            href={TALABAT_LINK}
            className="rounded-full bg-[#F7941D] px-6 py-3 font-black text-white"
          >
            Order on Talabat
          </a>

          <a
            href={WHATSAPP_LINK}
            className="rounded-full border border-emerald-500 px-6 py-3 font-black text-emerald-400"
          >
            WhatsApp Order
          </a>
        </div>

        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-xl border border-white/15 px-4 py-2 text-sm font-black text-white">
            Menu
          </summary>

          <div className="absolute right-0 mt-4 w-64 rounded-2xl border border-white/10 bg-[#111111] p-4 shadow-2xl">
            <div className="mb-4 border-b border-white/10 pb-4">
              <BrandLogo size="medium" />
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-4 py-3 font-bold text-zinc-300 hover:bg-white/10 hover:text-[#F7941D]"
                >
                  {link.label}
                </a>
              ))}

              <a
                href={TALABAT_LINK}
                className="mt-2 rounded-xl bg-[#F7941D] px-4 py-3 text-center font-black text-white"
              >
                Order on Talabat
              </a>

              <a
                href={WHATSAPP_LINK}
                className="rounded-xl border border-emerald-500 px-4 py-3 text-center font-black text-emerald-400"
              >
                WhatsApp Order
              </a>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
  centered = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <section id={id} className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className={centered ? "text-center" : ""}>
          <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#F7941D]">
            {eyebrow}
          </p>

          <h2 className="mb-8 text-4xl font-black leading-tight md:text-6xl">
            {title}
          </h2>
        </div>

        {children}
      </div>
    </section>
  );
}

function BrandLogo({
  size = "medium",
  centered = false,
}: {
  size?: "small" | "medium" | "large";
  centered?: boolean;
}) {
  const logoSize =
    size === "large" ? "h-24 w-24" : size === "small" ? "h-12 w-12" : "h-16 w-16";

  return (
    <div className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
      <div
        className={`relative shrink-0 overflow-hidden rounded-full bg-white p-1 shadow-lg ring-2 ring-[#F7941D] ${logoSize}`}
      >
        <Image
          src={LOGO_SRC}
          alt="Al Noukhatha Kitchen logo"
          fill
          priority={size === "large"}
          sizes={
            size === "large"
              ? "96px"
              : size === "small"
                ? "48px"
                : "64px"
          }
          className="object-contain"
        />
      </div>

      <div className="leading-tight">
        <p
          className={`font-black text-white ${
            size === "large" ? "text-3xl md:text-4xl" : "text-lg"
          }`}
        >
          Al Noukhatha
        </p>
        <p
          className={`font-black uppercase tracking-wider text-[#F7941D] ${
            size === "large" ? "text-base md:text-lg" : "text-sm"
          }`}
        >
          Kitchen
        </p>
      </div>
    </div>
  );
}

function LogoOnly({
  size = "medium",
}: {
  size?: "small" | "medium" | "large";
}) {
  const logoSize =
    size === "large" ? "h-24 w-24" : size === "small" ? "h-12 w-12" : "h-16 w-16";

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-white p-1 shadow-lg ring-2 ring-[#F7941D] ${logoSize}`}
    >
      <Image
        src={LOGO_SRC}
        alt="Al Noukhatha Kitchen logo"
        fill
        sizes={
          size === "large" ? "96px" : size === "small" ? "48px" : "64px"
        }
        className="object-contain"
      />
    </div>
  );
}

function FoodImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}

function Input({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-bold">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none transition focus:border-[#F7941D]"
      />
    </label>
  );
}

function ContactItem({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-6">
      <p className="font-black">{title}</p>
      <p className="mt-1 text-zinc-400">{text}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111111] px-6 py-14 text-white md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 pt-12 md:grid-cols-4">
        <div>
          <div className="mb-4">
            <BrandLogo size="medium" />
          </div>

          <p className="leading-7 text-zinc-400">
            Authentic traditional meals in Bani Hajar, Qatar. Majboos, biryani,
            grills, seafood, and catering for all occasions.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href={WHATSAPP_LINK}
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-zinc-300 hover:bg-[#F7941D] hover:text-white"
            >
              W
            </a>

            <a
              href={INSTAGRAM_LINK}
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-zinc-300 hover:bg-[#F7941D] hover:text-white"
            >
              I
            </a>

            <a
              href={TALABAT_LINK}
              aria-label="Talabat"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-zinc-300 hover:bg-[#F7941D] hover:text-white"
            >
              T
            </a>
          </div>
        </div>

        <FooterLinks
          title="Quick Links"
          items={[
            ["Home", "#home"],
            ["About", "#about"],
            ["Menu", "#menu"],
            ["Catering", "#catering"],
            ["Gallery", "#gallery"],
            ["Reviews", "#reviews"],
            ["Contact", "#contact"],
          ]}
        />

        <FooterLinks
          title="Menu Categories"
          items={[
            ["Chicken Meals", "#menu"],
            ["Meat Meals", "#menu"],
            ["Fish Meals", "#menu"],
            ["Salona", "#menu"],
            ["Trays", "#menu"],
            ["Seafood", "#menu"],
            ["Salads", "#menu"],
            ["Desserts", "#menu"],
            ["Drinks", "#menu"],
          ]}
        />

        <div>
          <h3 className="mb-5 font-black uppercase">Contact</h3>

          <p className="text-zinc-400">Location</p>
          <p className="mb-4">Bani Hajar, Qatar</p>

          <p className="text-zinc-400">Phone</p>
          <p className="mb-4">{PHONE_NUMBER}</p>

          <p className="text-zinc-400">Order Online</p>
          <p>
            <a href={TALABAT_LINK} className="text-[#F7941D]">
              Talabat
            </a>{" "}
            <span className="text-zinc-500">•</span>{" "}
            <a href={WHATSAPP_LINK} className="text-emerald-400">
              WhatsApp
            </a>
          </p>

          <p className="mt-4 text-zinc-400">Social</p>
          <a href={INSTAGRAM_LINK} className="text-[#F7941D]">
            Instagram
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-500 md:flex-row">
        <p>© 2026 Al Noukhatha Kitchen. All rights reserved.</p>
        <p>
          Website concept created by{" "}
          <span className="font-black text-[#F7941D]">Tokilo Technologies</span>
        </p>
      </div>
    </footer>
  );
}

function FooterLinks({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div>
      <h3 className="mb-5 font-black uppercase">{title}</h3>

      <ul className="space-y-3 text-zinc-400">
        {items.map(([label, href]) => (
          <li key={label}>
            <a href={href} className="hover:text-[#F7941D]">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}