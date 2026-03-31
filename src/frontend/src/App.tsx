import { useEffect, useState } from "react";

const ORDER_URL = "https://official-glycolean.com/";
const BOTTLE_IMG =
  "/assets/screenshot_2026-03-17_155541-019d4296-3bc4-75ad-9974-0ac5e0996607.png";
const PRICING_IMG = "/assets/image-019d4296-3d8f-71bc-9f33-c3b6ec65936b.png";

function OrderLink({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={ORDER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function StarRating() {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {["s1", "s2", "s3", "s4", "s5"].map((k) => (
        <svg
          key={k}
          className="w-5 h-5 text-yellow-400 fill-current"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const faqs = [
  {
    q: "What are Glyco Lean Drops?",
    a: "Glyco Lean Drops are a natural dietary supplement designed to support balanced blood sugar levels, healthy metabolism, and steady daily energy. The formula contains plant-based extracts, vitamins, and minerals that work with the body's natural processes to promote overall metabolic wellness.",
  },
  {
    q: "How do Glyco Lean Drops work?",
    a: "Glyco Lean Drops support the body's natural glucose metabolism and insulin function. The carefully selected ingredients help the body process carbohydrates efficiently, which may contribute to balanced blood sugar levels and consistent energy throughout the day.",
  },
  {
    q: "Who should consider using Glyco Lean Drops?",
    a: "Glyco Lean Drops are designed for adults who want to support healthy blood sugar balance and metabolic health. If you are pregnant, nursing, taking medication, or managing a medical condition, consult a healthcare professional before using this supplement.",
  },
  {
    q: "How should Glyco Lean Drops be used?",
    a: "For best results, follow the serving instructions listed on the product label. Regular daily use combined with a balanced diet and active lifestyle can help support optimal metabolic wellness.",
  },
  {
    q: "When can I expect to see results?",
    a: "Results may vary depending on individual health, diet, and lifestyle. Many users choose to take Glyco Lean Drops consistently for several weeks as part of their wellness routine to support balanced energy and metabolic health.",
  },
  {
    q: "Are Glyco Lean Drops safe?",
    a: "Glyco Lean Drops are formulated using natural ingredients and are generally well tolerated. However, individuals with allergies or existing medical conditions should consult a healthcare professional before adding any new dietary supplement to their routine.",
  },
];

const ingredients = [
  {
    name: "Green Tea Extract",
    desc: "Contains natural antioxidants and beneficial compounds that help support healthy metabolism and promote balanced energy levels throughout the day.",
    icon: "🍵",
  },
  {
    name: "Grape Seed Extract",
    desc: "Rich in antioxidants that help protect cells from oxidative stress while supporting healthy circulation and metabolic balance.",
    icon: "🍇",
  },
  {
    name: "Eleutherococcus Senticosus",
    desc: "Often referred to as Siberian ginseng, this adaptogenic herb helps support energy, resilience to stress, and overall metabolic function.",
    icon: "🌿",
  },
  {
    name: "Maca Root Extract",
    desc: "Traditionally used to help promote natural energy levels, endurance, and metabolic balance while supporting overall vitality.",
    icon: "🌱",
  },
  {
    name: "African Mango Seed Extract",
    desc: "Traditionally used to support healthy metabolism and appetite balance while promoting overall metabolic wellness.",
    icon: "🥭",
  },
  {
    name: "Astragalus Root Extract",
    desc: "A traditional herbal ingredient known for supporting immune health, metabolic balance, and overall wellness.",
    icon: "🌾",
  },
];

const benefits = [
  {
    num: "1",
    title: "Supports Healthy Blood Sugar Balance",
    desc: "Glyco Lean Drops help support balanced glucose levels by assisting the body's natural insulin response and encouraging efficient glucose utilization for daily energy.",
  },
  {
    num: "2",
    title: "Helps Control Sugar Cravings",
    desc: "The botanical ingredients in Glyco Lean Drops may help support balanced glucose absorption, which can help reduce cravings for sugary foods and encourage healthier dietary habits.",
  },
  {
    num: "3",
    title: "Promotes Steady Energy Levels",
    desc: "By helping maintain stable blood sugar, Glyco Lean Drops support consistent daily energy and may help reduce fatigue caused by sudden glucose fluctuations.",
  },
  {
    num: "4",
    title: "Supports Healthy Metabolism",
    desc: "Glyco Lean Drops assist the body's natural metabolic processes by supporting efficient carbohydrate metabolism and balanced nutrient utilization.",
  },
  {
    num: "5",
    title: "Encourages Healthy Weight Goals",
    desc: "Balanced blood sugar and reduced cravings may help support healthier eating patterns, which can contribute to maintaining a balanced weight and improved lifestyle habits.",
  },
  {
    num: "6",
    title: "Supports Overall Wellness",
    desc: "Glyco Lean Drops include natural plant compounds and antioxidants that help support metabolic health and promote overall daily wellness.",
  },
];

const navLinks: [string, string][] = [
  ["Home", "home"],
  ["About", "about"],
  ["How It Works", "how-it-works"],
  ["Pricing", "pricing"],
  ["Reviews", "reviews"],
  ["Benefits", "benefits"],
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-sans">
      {/* ===================== NAVBAR ===================== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <OrderLink className="flex items-center gap-2 text-xl font-bold text-green-800 hover:text-green-700">
              <svg
                className="w-7 h-7 text-green-600 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 4-8 8-4.55-2.46-6.5-5.12-7-6C4.5 6.5 3 9.75 3 12.5c0 3 2 5.5 3 6a6 6 0 01-1-3.5c0-1.5.5-2.75 1-3.5.5 1.5 2.5 4.5 7.5 6.5C13.5 16.5 14 13 17 8z" />
              </svg>
              <span>Glyco Lean®</span>
            </OrderLink>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(([label, id]) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-sm text-gray-700 hover:text-green-700 font-medium transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Order Now button */}
            <div className="flex items-center gap-3">
              <OrderLink className="hidden sm:inline-flex items-center bg-green-700 text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-green-800 transition-colors shadow">
                Order Now
              </OrderLink>
              <button
                type="button"
                className="md:hidden p-2 text-gray-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2">
            {navLinks.map(([label, id]) => (
              <button
                type="button"
                key={id}
                onClick={() => scrollTo(id)}
                className="block w-full text-left text-gray-700 hover:text-green-700 py-2 font-medium"
              >
                {label}
              </button>
            ))}
            <OrderLink className="block w-full text-center bg-green-700 text-white font-semibold px-5 py-2 rounded-full hover:bg-green-800 mt-2">
              Order Now
            </OrderLink>
          </div>
        )}
      </nav>

      {/* ===================== HERO ===================== */}
      <section
        id="home"
        className="pt-16 min-h-screen flex items-center"
        style={{
          background:
            "linear-gradient(135deg, #DFF0DE 0%, #EEF7EE 60%, #F0FAF0 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              Advanced Blood Sugar Support
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
              Glyco Lean™ – Advanced Natural Support for Healthy Blood Sugar and
              Metabolic Balance
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Glyco Lean™ is a premium plant-based dietary supplement designed
              to support balanced blood sugar levels, healthy metabolism, and
              consistent daily energy. A simple daily addition to help you
              maintain a healthier lifestyle naturally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <OrderLink className="inline-flex justify-center items-center bg-green-700 text-white font-bold px-7 py-3.5 rounded-full hover:bg-green-800 transition-colors shadow-lg text-base">
                Order Glyco Lean Today – Only $49 Per Bottle
              </OrderLink>
              <OrderLink className="inline-flex justify-center items-center border-2 border-green-700 text-green-700 font-semibold px-7 py-3.5 rounded-full hover:bg-green-50 transition-colors text-base">
                Visit Official Website!
              </OrderLink>
            </div>
            {/* Trust badges row */}
            <div className="flex flex-wrap gap-4">
              {[
                {
                  label: "FDA Registered",
                  sub: "Facility",
                  iconPath:
                    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                },
                {
                  label: "100% Natural",
                  sub: "Ingredients",
                  iconPath:
                    "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
                },
                {
                  label: "Made In USA",
                  sub: "Proudly American",
                  iconPath:
                    "M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9",
                },
                {
                  label: "GMP Certified",
                  sub: "Facility",
                  iconPath:
                    "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
                },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex flex-col items-center bg-white rounded-xl px-4 py-3 shadow-sm border border-green-100 min-w-[90px]"
                >
                  <div className="bg-green-50 rounded-full p-2 mb-1">
                    <svg
                      className="w-8 h-8 text-green-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d={badge.iconPath}
                      />
                    </svg>
                  </div>
                  <p className="text-xs font-bold text-gray-800 text-center leading-tight">
                    {badge.label}
                  </p>
                  <p className="text-xs text-gray-500 text-center">
                    {badge.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src={BOTTLE_IMG}
              alt="Glyco Lean product bottle with 60-day money back guarantee"
              className="w-full max-w-md drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              What is the Glyco Lean?
            </h2>
            <p className="text-green-700 font-semibold text-lg">
              Glyco Lean™ – Natural Support for Healthy Blood Sugar &amp;
              Metabolism
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <img
                src={BOTTLE_IMG}
                alt="Glyco Lean bottle with 60-day money back guarantee"
                className="w-64 drop-shadow-xl"
              />
            </div>
            <div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Glyco Lean™ is a plant-based dietary supplement designed to
                support balanced blood sugar levels and healthy metabolic
                function. Maintaining stable glucose levels is essential for
                sustained energy, mental clarity, and overall wellness.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Helps support balanced blood sugar levels",
                  "Promotes steady daily energy",
                  "Supports reduced sugar cravings",
                  "Encourages healthy metabolic function",
                  "Made with carefully selected natural ingredients",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0 fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <OrderLink className="inline-flex items-center bg-green-700 text-white font-bold px-7 py-3 rounded-full hover:bg-green-800 transition-colors shadow">
                Order Glyco Lean Today
              </OrderLink>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== REVIEWS ===================== */}
      <section id="reviews" className="py-20" style={{ background: "#F7FAF7" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              What Customers Are Saying About Glyco Lean?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Emily Carter",
                location: "Chicago, Illinois",
                img: "/assets/generated/customer-emily.dim_100x100.png",
                review:
                  "I started using Glyco Lean a few weeks ago to help support my overall wellness. I've noticed my daily energy feels more balanced and I don't experience the same mid-day slump I used to have. It fits perfectly into my routine.",
              },
              {
                name: "Jennifer Bennett",
                location: "Denver, Colorado",
                img: "/assets/generated/customer-jennifer.dim_100x100.png",
                review:
                  "Glyco Lean has been a great addition to my health routine. I feel more consistent energy during the day and fewer cravings between meals. I also like that the formula focuses on natural ingredients.",
              },
              {
                name: "Laura Mitchell",
                location: "Phoenix, Arizona",
                img: "/assets/generated/customer-laura.dim_100x100.png",
                review:
                  "After using Glyco Lean for about a month, I've noticed better energy throughout my day. It has also helped me stay more mindful about my eating habits and maintain a healthier routine.",
              },
            ].map((review) => (
              <div
                key={review.name}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex flex-col"
              >
                <StarRating />
                <p className="text-gray-600 mt-4 mb-6 leading-relaxed flex-1">
                  "{review.review}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={review.img}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-green-100"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{review.name}</p>
                    <p className="text-sm text-gray-500">
                      {review.location} •{" "}
                      <span className="text-green-600">Verified Buyer</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              How Glyco Lean Supports Healthy Blood Sugar Balance Naturally?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Glyco Lean Drops are designed to support natural blood sugar
              balance, metabolic health, and steady daily energy using a
              carefully crafted plant-based formula.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <img
                src={BOTTLE_IMG}
                alt="Glyco Lean product bottle"
                className="w-80 drop-shadow-xl"
              />
            </div>
            <div className="space-y-6">
              {[
                {
                  num: "1",
                  title: "Supporting Healthy Insulin Function",
                  desc: "Glyco Lean Drops include nutrients that help support insulin sensitivity and efficient glucose utilization, helping the body maintain balanced blood sugar levels naturally.",
                },
                {
                  num: "2",
                  title: "Encouraging Healthy Glucose Metabolism",
                  desc: "Glyco Lean Drops contain plant-based ingredients and essential minerals that help support the body's ability to process carbohydrates more efficiently.",
                },
                {
                  num: "3",
                  title: "Helping Reduce Sugar Cravings",
                  desc: "Glyco Lean includes botanical ingredients that may support balanced glucose absorption and help reduce unnecessary sugar cravings.",
                },
                {
                  num: "4",
                  title: "Promoting Natural Energy & Metabolic Balance",
                  desc: "Glyco Lean Drops support the body's natural metabolic activity by helping convert nutrients into usable energy, reducing fatigue and supporting overall metabolic wellness.",
                },
              ].map((step) => (
                <div key={step.num} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PRICING ===================== */}
      <section
        id="pricing"
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #DFF0DE 0%, #EEF7EE 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Limited Time Special Pricing – Act Now!
            </h2>
            <p className="text-gray-600">
              Choose your package and save big on Glyco Lean Drops
            </p>
          </div>

          {/* Pricing image */}
          <div className="flex justify-center mb-8">
            <img
              src={PRICING_IMG}
              alt="Glyco Lean pricing packages – Basic 2 Bottles $79/bottle, Most Popular 3 Bottles $69/bottle, Best Value 6 Bottles $49/bottle"
              className="w-full max-w-4xl rounded-2xl shadow-xl"
            />
          </div>

          {/* CTA below pricing image */}
          <div className="flex justify-center">
            <OrderLink
              className="inline-flex items-center gap-2 bg-green-700 text-white font-extrabold px-10 py-4 rounded-full hover:bg-green-800 transition-colors shadow-xl text-lg"
              data-ocid="pricing.primary_button"
            >
              <svg
                className="w-5 h-5 fill-current"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              Order Now – Best Value at $49/Bottle
            </OrderLink>
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            🔒 Secure Checkout &nbsp;•&nbsp; 60-Day Money-Back Guarantee
            &nbsp;•&nbsp; Free Shipping
          </p>
        </div>
      </section>

      {/* ===================== BENEFITS ===================== */}
      <section id="benefits" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Key Benefits of Glyco Lean
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Glyco Lean Drops are designed to help support balanced blood sugar
              levels and healthy metabolic function through a carefully crafted
              natural formula.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b) => (
              <div
                key={b.num}
                className="rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white"
              >
                <div className="w-10 h-10 bg-green-700 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {b.num}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <OrderLink className="inline-flex items-center bg-green-700 text-white font-bold px-8 py-3.5 rounded-full hover:bg-green-800 transition-colors shadow-lg">
              Order Glyco Lean Today
            </OrderLink>
          </div>
        </div>
      </section>

      {/* ===================== MONEY BACK GUARANTEE ===================== */}
      <section className="py-20" style={{ background: "#EEF7EE" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <img
                src={BOTTLE_IMG}
                alt="Glyco Lean bottle with 60-day money back guarantee badge"
                className="w-64 drop-shadow-xl"
              />
            </div>
            <div>
              <p className="text-green-700 font-semibold text-sm uppercase tracking-wide mb-2">
                60-Day Risk-Free Satisfaction Guarantee
              </p>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                Try Glyco Lean Drops with Complete Confidence
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Your satisfaction matters to us. That&apos;s why every order of{" "}
                <strong>Glyco Lean Drops</strong> is protected by a full 60-day
                money-back guarantee from the date of purchase. If you are not
                fully satisfied for any reason, simply contact our customer
                support team within 60 days for a full refund.
              </p>
              <OrderLink className="inline-flex items-center bg-green-700 text-white font-bold px-7 py-3 rounded-full hover:bg-green-800 transition-colors shadow">
                Order Glyco Lean Today
              </OrderLink>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== INGREDIENTS ===================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Natural Ingredients in Glyco Lean™
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Glyco Lean Drops feature a powerful blend of carefully selected
              botanical extracts, vitamins, and essential nutrients designed to
              support balanced blood sugar levels and healthy metabolism.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {ingredients.map((ing) => (
              <div
                key={ing.name}
                className="rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white flex gap-4 items-start"
              >
                <div className="text-3xl w-14 h-14 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0">
                  {ing.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{ing.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {ing.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section id="faq" className="py-20" style={{ background: "#F7FAF7" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={faq.q}
                className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  className="w-full text-left flex justify-between items-center px-6 py-4 font-semibold text-gray-900 hover:text-green-700 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{faq.q}</span>
                  <svg
                    className={`w-5 h-5 text-green-600 transition-transform flex-shrink-0 ml-2 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-50">
                    <p className="pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA BANNER ===================== */}
      <section className="py-20 bg-green-800 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src={BOTTLE_IMG}
            alt="Glyco Lean product bottle"
            className="w-48 mx-auto mb-6 drop-shadow-xl"
          />
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Don&apos;t Wait Any Longer! Order Discounted Glyco Lean
          </h2>
          <p className="text-green-200 text-lg mb-2">
            <s>Regular Price: $79 per Bottle</s>
          </p>
          <p className="text-yellow-300 text-2xl font-bold mb-8">
            Today Only: $49 per Bottle
          </p>
          <OrderLink className="inline-flex items-center bg-white text-green-800 font-extrabold px-10 py-4 rounded-full hover:bg-green-50 transition-colors shadow-xl text-lg">
            Order Now – Only $49 Per Bottle
          </OrderLink>
          <p className="text-green-300 text-sm mt-4">
            🔒 Secure Checkout • 60-Day Money-Back Guarantee
          </p>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-green-900 text-green-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <OrderLink className="flex items-center gap-2 text-lg font-bold text-white hover:text-green-200">
                <svg
                  className="w-6 h-6 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 4-8 8-4.55-2.46-6.5-5.12-7-6C4.5 6.5 3 9.75 3 12.5c0 3 2 5.5 3 6a6 6 0 01-1-3.5c0-1.5.5-2.75 1-3.5.5 1.5 2.5 4.5 7.5 6.5C13.5 16.5 14 13 17 8z" />
                </svg>
                Glyco Lean®
              </OrderLink>
              <p className="text-green-300 text-sm mt-2">
                Advanced Natural Support for Healthy Blood Sugar
              </p>
            </div>
            <div>
              <p className="font-semibold text-white mb-3">Quick Links</p>
              <div className="flex flex-col gap-2">
                {navLinks.map(([label, id]) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => scrollTo(id)}
                    className="text-left text-green-300 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-semibold text-white mb-3">Legal</p>
              <div className="flex flex-col gap-2">
                {["Privacy Policy", "Disclaimer", "Terms & Conditions"].map(
                  (label) => (
                    <OrderLink
                      key={label}
                      className="text-green-300 hover:text-white text-sm transition-colors"
                    >
                      {label}
                    </OrderLink>
                  ),
                )}
              </div>
            </div>
          </div>
          <div className="border-t border-green-800 pt-6 text-center">
            <p className="text-green-400 text-xs max-w-3xl mx-auto leading-relaxed">
              The statements on this website have not been evaluated by the Food
              and Drug Administration. Glyco Lean™ is not intended to diagnose,
              treat, cure, or prevent any disease. Individual results may vary.
              Consult a healthcare professional before use.
            </p>
            <p className="text-green-500 text-xs mt-3">
              &copy; Copyright 2026{" "}
              <OrderLink className="hover:text-white underline">
                Glyco Lean™
              </OrderLink>{" "}
              All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
