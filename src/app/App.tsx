import { useState, useEffect, useRef } from "react";
import {
  MapPin, Phone, Mail, Navigation2, Shield, Truck, Clock,
  Users, Menu, X, Award, Globe, Satellite, Eye, ChevronDown,
  CheckCircle, Zap, ArrowRight, LogIn, MessageCircle
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoSrc from "@/imports/logo.png";
import gallery1 from "@/imports/1.jpeg";
import gallery2 from "@/imports/2.jpeg";
import gallery3 from "@/imports/3.jpeg";
import gallery4 from "@/imports/4.jpeg";
import gallery5 from "@/imports/5.jpeg";
import gallery6 from "@/imports/6.jpeg";
import gallery7 from "@/imports/7.jpeg";
import gallery8 from "@/imports/8.jpeg";
import gallery9 from "@/imports/9.jpeg";
import gallery10 from "@/imports/10.jpeg";
import gallery11 from "@/imports/11.jpeg";
import gallery12 from "@/imports/12.jpeg";
import gallery13 from "@/imports/13.jpeg";
import gallery14 from "@/imports/14.jpeg";
import gallery15 from "@/imports/15.jpeg";

// ── Data ──────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

const HERO_SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1764347923709-fc48487f2486?w=1600&h=900&fit=crop&auto=format",
    alt: "Smartphone navigation app showing GPS route on car dashboard",
    caption: "Real-Time GPS Tracking",
    sub: "Monitor every vehicle, asset, and shipment with pin-point accuracy — live.",
  },
  {
    url: "https://images.unsplash.com/photo-1634743556192-d19f0c69ff3a?w=1600&h=900&fit=crop&auto=format",
    alt: "Car dashboard GPS device installed for vehicle tracking",
    caption: "Vehicle Tracking Devices",
    sub: "Professional OBD & hardwired GPS installations for cars, trucks, and two-wheelers.",
  },
  {
    url: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1600&h=900&fit=crop&auto=format",
    alt: "Fleet of commercial trucks parked in a transport yard",
    caption: "Fleet Management Solutions",
    sub: "Complete visibility over your entire vehicle fleet — 24 hours, 7 days a week.",
  },
  {
    url: "https://images.unsplash.com/photo-1501300140941-6c556d26c1b9?w=1600&h=900&fit=crop&auto=format",
    alt: "GPS navigator device turned on showing map",
    caption: "Precise Location Monitoring",
    sub: "Accurate to within 3 metres — anywhere across India, anytime.",
  },
  {
    url: "https://images.unsplash.com/photo-1629016433475-b4f12256de3d?w=1600&h=900&fit=crop&auto=format",
    alt: "Commercial truck on highway with GPS fleet tracking",
    caption: "Anti-Theft & Recovery",
    sub: "Instant theft alerts, remote engine cut-off, and dedicated recovery support.",
  },
];

const STATS = [
  { value: "2000+", label: "Happy Customers", icon: Users },
  { value: "8+", label: "Years Experience", icon: Award },
  { value: "24/7", label: "Customer Support", icon: Clock },
  { value: "5000+", label: "GPS Installed", icon: Satellite },
];

const PRODUCTS = [
  {
    imageUrl: "https://images.unsplash.com/photo-1626581807509-9fed47936ec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "4G Wire GPS Tracker",
    description: "Advanced 4G LTE hardwired GPS tracker with high-speed connectivity. Real-time tracking with superior accuracy and faster data transmission.",
    accent: "primary",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1658373498576-ba80726e975a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "2G Wire GPS Tracker",
    description: "Reliable 2G hardwired GPS tracker for vehicles. Cost-effective solution with stable connectivity and long-term durability.",
    accent: "green",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1765959106936-851735565c12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Dashcam with GPS Tracker",
    description: "Dual-purpose dashcam with integrated GPS tracking. Record your journey while monitoring location, speed, and route history.",
    accent: "primary",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1697665896491-c88543c6cd77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Wireless GPS Tracker",
    description: "Portable battery-powered GPS tracker with long battery life. Perfect for assets, containers, and temporary vehicle monitoring.",
    accent: "green",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1600080726065-cc806a0ef302?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "OBD GPS Tracker",
    description: "Plug-and-play OBD GPS tracker — no installation needed. Simply insert into your vehicle's OBD port and start tracking instantly.",
    accent: "primary",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1746740403888-c16d387f65c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Car Charger GPS Tracker",
    description: "GPS tracker disguised as a car charger. Discreet tracking solution with dual USB ports — charge your devices while tracking.",
    accent: "green",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1743491856718-cb51601e86dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Magnet GPS Tracker",
    description: "Strong magnetic GPS tracker for easy attachment. Ideal for vehicles, equipment, and assets — no installation required.",
    accent: "primary",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1668207985574-8aa41b3a3708?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "I Card GPS Tracker",
    description: "Ultra-slim credit card-sized GPS tracker. Fits in wallets, bags, and pockets — perfect for personal safety and asset tracking.",
    accent: "green",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1773399452188-a42e29543bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Personal GPS Tracker",
    description: "Compact personal GPS tracker with SOS button. Ideal for children, elderly care, and lone workers with geo-fence alerts.",
    accent: "primary",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1762768771889-39edca398901?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Smart Watch GPS Tracker",
    description: "Multi-functional smartwatch with GPS tracking. Health monitoring, real-time location, SOS alerts, and fitness tracking combined.",
    accent: "green",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1721855806374-4285051c3b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Pet GPS Tracker",
    description: "Lightweight waterproof GPS tracker for pets. Keep your dogs and cats safe with real-time location and geo-fence notifications.",
    accent: "primary",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1700568628660-1ade8e19dc07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&h=400",
    title: "Fuel Sensor / Fuel Monitoring",
    description: "Advanced fuel monitoring system with real-time consumption tracking. Prevent fuel theft and optimize fleet fuel efficiency.",
    accent: "green",
  },
];

const GALLERY = [
  {
    url: gallery1,
    alt: "Dashcam GPS tracker with 4G features - Real-time positioning, panic button, dual channel",
    caption: "Dashcam GPS Features",
  },
  {
    url: gallery2,
    alt: "FlyTrack GPS tracking devices and accessories",
    caption: "GPS Tracking Devices",
  },
  {
    url: gallery3,
    alt: "Vehicle GPS tracker installation",
    caption: "GPS Installation",
  },
  {
    url: gallery4,
    alt: "GPS tracking hardware and equipment",
    caption: "Tracking Hardware",
  },
  {
    url: gallery5,
    alt: "FlyTrack GPS products showcase",
    caption: "Product Showcase",
  },
  {
    url: gallery6,
    alt: "GPS tracker devices and components",
    caption: "GPS Components",
  },
  {
    url: gallery7,
    alt: "Vehicle tracking system installation",
    caption: "System Installation",
  },
  {
    url: gallery8,
    alt: "GPS tracking products display",
    caption: "Products Display",
  },
  {
    url: gallery9,
    alt: "FlyTrack GPS technology solutions",
    caption: "GPS Solutions",
  },
  {
    url: gallery10,
    alt: "Professional GPS tracking equipment",
    caption: "Professional Equipment",
  },
  {
    url: gallery11,
    alt: "Car charger GPS tracker with multiple features",
    caption: "Car Charger GPS",
  },
  {
    url: gallery12,
    alt: "FlyTrack GPS tracker models",
    caption: "GPS Tracker Models",
  },
  {
    url: gallery13,
    alt: "GPS tracking installation showcase",
    caption: "Installation Work",
  },
  {
    url: gallery14,
    alt: "Vehicle tracking devices display",
    caption: "Tracking Devices",
  },
  {
    url: gallery15,
    alt: "FlyTrack GPS product range",
    caption: "Product Range",
  },
];

const WHY_US = [
  "Authorised GPS Dealer & Certified Installation Centre",
  "Coverage across West Bengal & Eastern India",
  "24/7 Live Tracking Dashboard & Mobile App",
  "Dedicated on-call support — emergency response within 2 hrs",
  "Competitive pricing with no hidden charges",
  "Since 2016 — serving 2000+ customers across Midnapore region",
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });

  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const productsRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const sectionMap = {
    home: homeRef,
    about: aboutRef,
    products: productsRef,
    gallery: galleryRef,
    contact: contactRef,
  } as const;

  // SEO meta setup
  useEffect(() => {
    document.title = "FlyTrack GPS Technology | Professional GPS Tracking Systems — Midnapore, West Bengal";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };
    setMeta("description", "FlyTrack GPS Technology — Professional GPS tracking systems, vehicle tracking, fleet management & fuel monitoring solutions in Midnapore, West Bengal. 2000+ happy customers, 5000+ installations. Call 9933554946.");
    setMeta("keywords", "FlyTrack GPS Technology, GPS tracking Midnapore, vehicle tracking West Bengal, 4G GPS tracker, OBD tracker, dashcam GPS, fuel sensor, fleet management, Manas Kumar Jana");
    setMeta("author", "FlyTrack GPS Technology - Manas Kumar Jana");
  }, []);

  // Hero auto-advance every 5 s
  useEffect(() => {
    const timer = setInterval(() => setHeroIndex(p => (p + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  // Sticky nav + active section
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 60);
      const order: Array<keyof typeof sectionMap> = ["contact", "gallery", "products", "about", "home"];
      for (const id of order) {
        const el = sectionMap[id].current;
        if (el && el.getBoundingClientRect().top <= 90) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    sectionMap[id as keyof typeof sectionMap]?.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for reaching out! The FlyTrack GPS Technology team will contact you shortly.");
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ════════════════════ NAVBAR ════════════════════ */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/96 backdrop-blur-md shadow-[0_1px_12px_rgba(22,39,24,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo("home")}
              className="flex items-center focus:outline-none"
            >
              <div className={`rounded-xl px-3 py-1.5 transition-colors duration-300 ${!isScrolled ? "bg-white/95" : ""}`}>
                <ImageWithFallback
                  src={logoSrc}
                  alt="FlyTrack GPS Technology — Track Every Route, Secure Every Journey"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </div>
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeSection === link.id
                      ? "text-primary bg-primary/10"
                      : isScrolled
                      ? "text-foreground hover:text-primary hover:bg-primary/6"
                      : "text-white/90 hover:text-white hover:bg-white/12"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => alert("Customer login portal coming soon!")}
                className={`ml-3 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1.5 border ${
                  isScrolled
                    ? "text-primary border-primary/30 hover:bg-primary/5"
                    : "text-white border-white/30 hover:bg-white/10"
                }`}
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="ml-1 px-5 py-2 bg-primary text-white rounded-md text-sm font-semibold hover:bg-primary/85 transition-colors shadow-sm"
              >
                Free Quote
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-md"
              onClick={() => setMobileMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen
                ? <X className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
                : <Menu className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
              }
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border shadow-lg">
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => { alert("Customer login portal coming soon!"); setMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 flex items-center gap-2 border border-border"
              >
                <LogIn className="w-4 h-4" />
                Customer Login
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="w-full mt-2 py-3 bg-primary text-white rounded-md text-sm font-semibold"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ════════════════════ HERO ════════════════════ */}
      <section ref={homeRef} id="home" className="relative h-screen min-h-[600px] overflow-hidden">
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === heroIndex ? "opacity-100" : "opacity-0"}`}
          >
            <div className="w-full h-full bg-gray-800">
              <img
                src={slide.url}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-accent/25 border border-accent/40 rounded-full px-4 py-1.5 mb-6">
              <Satellite className="w-3.5 h-3.5 text-green-300" />
              <span
                className="text-green-300 text-xs uppercase tracking-widest"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Live GPS Tracking
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              {HERO_SLIDES[heroIndex].caption}
            </h1>
            <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed max-w-xl">
              {HERO_SLIDES[heroIndex].sub}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollTo("products")}
                className="px-7 py-3 bg-primary text-white rounded-md font-semibold hover:bg-primary/85 transition-all duration-200 flex items-center gap-2 shadow-md"
              >
                Our Products <Navigation2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-7 py-3 bg-white/12 backdrop-blur-sm border border-white/30 text-white rounded-md font-semibold hover:bg-white/22 transition-all duration-200"
              >
                Contact Us
              </button>
            </div>

            {/* Quick contact strip */}
            <div className="mt-10 flex flex-wrap gap-5">
              <a
                href="tel:+919933554946"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4 text-green-300" />
                +91 9933554946
              </a>
              <a
                href="https://wa.me/919933554946"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4 text-green-300" />
                WhatsApp
              </a>
              <a
                href="mailto:flytrackgps@gmail.com"
                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4 text-green-300" />
                flytrackgps@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`transition-all duration-300 rounded-full ${
                i === heroIndex ? "w-7 h-2 bg-accent" : "w-2 h-2 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="absolute bottom-8 right-6 z-10 hidden sm:flex flex-col items-center gap-1 text-white/35">
          <span className="text-[10px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* ════════════════════ STATS BAR ════════════════════ */}
      <div className="py-7" style={{ background: 'linear-gradient(135deg, #7B1F3F 0%, #6B2D5C 50%, #5B3A70 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div
                      className="text-2xl font-bold text-purple-200 leading-none"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-white/65 text-xs mt-0.5">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ════════════════════ ABOUT ════════════════════ */}
      <section ref={aboutRef} id="about" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1492168732976-2676c584c675?w=800&h=600&fit=crop&auto=format"
                  alt="Aerial overview of a GPS-monitored truck fleet depot"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-xl shadow-lg p-4 border border-border max-w-[200px]">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div
                      className="font-bold text-foreground text-sm"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      Midnapore Town
                    </div>
                    <div className="text-muted-foreground text-[11px]">West Bengal, India</div>
                  </div>
                </div>
              </div>
              {/* Experience badge */}
              <div className="absolute -top-5 -left-5 text-white rounded-xl shadow-lg p-4 text-center" style={{ background: 'linear-gradient(135deg, #9F7AEA 0%, #805AD5 100%)' }}>
                <div
                  className="text-3xl font-bold leading-none"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  8+
                </div>
                <div className="text-white/70 text-[11px] mt-0.5">Years of<br />Excellence</div>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <div
                className="inline-flex items-center gap-2 bg-accent/12 rounded-full px-4 py-1.5 mb-5"
                style={{ border: "1px solid rgba(77,155,66,0.25)" }}
              >
                <span
                  className="text-accent text-[11px] uppercase tracking-widest"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  About Us
                </span>
              </div>

              <h2
                className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                FlyTrack GPS <span className="text-primary">Technology</span>
              </h2>

              <p className="text-muted-foreground mb-4 leading-relaxed text-sm sm:text-base">
                <strong className="text-foreground">FlyTrack GPS Technology</strong> is a leading GPS tracking systems sales and service provider established in November 2016. Headquartered in Midnapore Town, West Bengal, we specialize in delivering reliable and affordable vehicle tracking, fleet management, fuel monitoring, and asset tracking solutions.
              </p>
              <p className="text-muted-foreground mb-7 leading-relaxed text-sm sm:text-base">
                Under the leadership of proprietor <strong className="text-foreground">Manas Kumar Jana</strong>, we have successfully served 2000+ happy customers with 5000+ GPS installations. Our state-of-the-art devices and round-the-clock monitoring ensure your vehicles, assets, and loved ones are always within reach.
              </p>

              <div className="space-y-2.5 mb-8">
                {WHY_US.map((item, idx) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className={`w-4.5 h-4.5 flex-shrink-0 mt-0.5 ${idx % 2 === 0 ? 'text-purple-500' : 'text-accent'}`} />
                    <span className="text-foreground text-sm">{item}</span>
                  </div>
                ))}
              </div>

              {/* Founder card */}
              <div className="bg-secondary rounded-xl p-5 border border-border">
                <div
                  className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Head Office
                </div>
                <div
                  className="font-bold text-foreground text-lg mb-1"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  FlyTrack GPS Technology
                </div>
                <div className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Mandal Complex, Rangamati University Road<br />
                  Opp. VSN School, Midnapore Town<br />
                  West Medinipur, West Bengal — 721102
                </div>
                <div className="text-xs text-muted-foreground mb-3">
                  <strong className="text-foreground">Proprietor:</strong> Manas Kumar Jana
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <a href="tel:+919933554946" className="flex items-center gap-1.5 text-primary hover:underline font-medium">
                    <Phone className="w-3.5 h-3.5" /> 9933554946
                  </a>
                  <a href="https://wa.me/919933554946" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-green-600 hover:underline font-medium">
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                  <a href="mailto:flytrackgps@gmail.com" className="flex items-center gap-1.5 text-primary hover:underline font-medium">
                    <Mail className="w-3.5 h-3.5" /> Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ PRODUCTS ════════════════════ */}
      <section ref={productsRef} id="products" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div
              className="inline-flex items-center gap-2 bg-accent/12 rounded-full px-4 py-1.5 mb-5"
              style={{ border: "1px solid rgba(77,155,66,0.25)" }}
            >
              <span
                className="text-accent text-[11px] uppercase tracking-widest"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Our Products
              </span>
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              GPS Tracking <span className="text-primary">Products</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Professional-grade GPS tracking devices for every need — from pet safety to commercial fleet management.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((product, i) => {
              const isMaroon = product.accent === "primary";
              const isPurple = i % 3 === 1; // Every 3rd product starting from index 1 will be purple
              return (
                <div
                  key={i}
                  className="group bg-white rounded-xl overflow-hidden border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  {/* Product Image */}
                  <div className="relative h-48 bg-muted overflow-hidden">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3
                      className="font-bold text-foreground text-lg mb-2"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {product.description}
                    </p>
                    <button
                      onClick={() => scrollTo("contact")}
                      className={`text-xs font-semibold flex items-center gap-1 transition-colors uppercase tracking-wide ${
                        isPurple
                          ? "text-purple-600 hover:text-purple-700"
                          : isMaroon
                          ? "text-primary hover:text-primary/70"
                          : "text-accent hover:text-accent/70"
                      }`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Get Price <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA strip */}
          <div className="mt-12 bg-primary rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <h3
                className="text-white text-2xl font-bold mb-1"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                Need help choosing the right GPS tracker?
              </h3>
              <p className="text-white/65 text-sm">Call us for a free consultation and product demo.</p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <a
                href="tel:+919933554946"
                className="px-6 py-2.5 bg-white text-primary rounded-md font-semibold text-sm hover:bg-green-50 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a
                href="https://wa.me/919933554946"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-green-500 text-white rounded-md font-semibold text-sm hover:bg-green-600 transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 py-2.5 bg-white/15 border border-white/30 text-white rounded-md font-semibold text-sm hover:bg-white/25 transition-colors"
              >
                Get Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ GALLERY ════════════════════ */}
      <section ref={galleryRef} id="gallery" className="py-20" style={{ background: 'linear-gradient(to bottom, #F9F5FF 0%, #F3F0FF 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5"
              style={{ background: 'rgba(159, 122, 234, 0.12)', border: '1px solid rgba(159, 122, 234, 0.25)' }}
            >
              <span
                className="text-[11px] uppercase tracking-widest"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: '#805AD5' }}
              >
                Gallery
              </span>
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              Our Work in <span style={{ color: '#805AD5' }}>Action</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Installations, fleet monitoring operations, and GPS solutions deployed across West Bengal and the eastern region.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY.map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl bg-muted aspect-[4/3]"
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="text-white font-semibold text-sm" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                    {item.caption}
                  </div>
                </div>
                {/* Corner tag always visible */}
                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
                  <span
                    className="text-white/80 text-[10px] uppercase tracking-wide"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {item.caption}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ CONTACT ════════════════════ */}
      <section ref={contactRef} id="contact" className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div
              className="inline-flex items-center gap-2 bg-accent/12 rounded-full px-4 py-1.5 mb-5"
              style={{ border: "1px solid rgba(77,155,66,0.25)" }}
            >
              <span
                className="text-accent text-[11px] uppercase tracking-widest"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Get in Touch
              </span>
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              Contact <span className="text-primary">FlyTrack GPS Technology</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Reach out for installation, technical support, or a free demo of our GPS tracking solutions.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-7">

            {/* Info panel */}
            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
                <h3
                  className="font-bold text-foreground text-xl mb-5"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Company Details
                </h3>
                <div className="space-y-5">
                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div
                        className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Phone
                      </div>
                      <a href="tel:+919933554946" className="block text-foreground text-sm font-medium hover:text-primary transition-colors">
                        +91 9933554946
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
                      <MessageCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <div
                        className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        WhatsApp
                      </div>
                      <a href="https://wa.me/919933554946" target="_blank" rel="noopener noreferrer" className="text-foreground text-sm font-medium hover:text-green-600 transition-colors">
                        +91 9933554946
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div
                        className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Email
                      </div>
                      <a href="mailto:flytrackgps@gmail.com" className="text-foreground text-sm font-medium hover:text-primary transition-colors">
                        flytrackgps@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div
                        className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Address
                      </div>
                      <p className="text-foreground text-sm leading-relaxed">
                        Mandal Complex, Rangamati University Road,<br />
                        Opp. VSN School, Midnapore Town,<br />
                        West Medinipur, WB — 721102
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <div
                        className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Business Hours
                      </div>
                      <p className="text-foreground text-sm">Mon – Sat: 9:00 AM – 7:00 PM</p>
                      <p className="text-muted-foreground text-xs mt-0.5">Emergency support: 24 / 7</p>
                    </div>
                  </div>

                  {/* Zap — response promise */}
                  <div className="flex items-start gap-3 pt-1 border-t border-border">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(159, 122, 234, 0.15)' }}>
                      <Zap className="w-4 h-4" style={{ color: '#805AD5' }} />
                    </div>
                    <div>
                      <p className="text-foreground text-sm font-medium">Fast Response Guarantee</p>
                      <p className="text-muted-foreground text-xs mt-0.5">We respond to all enquiries within 2 working hours.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form + Map */}
            <div className="lg:col-span-3 flex flex-col gap-6">

              {/* Contact form */}
              <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
                <h3
                  className="font-bold text-foreground text-xl mb-5"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Send a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your GPS tracking requirements — type of vehicle, number of units, etc."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/85 transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    Send Message <Navigation2 className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Google Map */}
              <div className="bg-white rounded-xl overflow-hidden border border-border shadow-sm flex-1 min-h-[260px]">
                <div className="bg-secondary px-4 py-2.5 flex items-center gap-2 border-b border-border">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium text-foreground">
                    Midnapore Town, West Medinipur, WB 721102
                  </span>
                </div>
                <iframe
                  title="JANAGPS Office Location — Midnapore Town, West Bengal"
                  src="https://maps.google.com/maps?q=Midnapore+Town,+West+Medinipur,+West+Bengal,+721102,+India&output=embed&z=14"
                  width="100%"
                  height="280"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ FOOTER ════════════════════ */}
      <footer className="bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-9 mb-10">

            {/* Brand col */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <div className="inline-block bg-white rounded-xl px-4 py-3">
                  <ImageWithFallback
                    src={logoSrc}
                    alt="FlyTrack GPS Technology — Track Every Route, Secure Every Journey"
                    className="h-16 sm:h-20 w-auto object-contain"
                  />
                </div>
              </div>
              <p className="text-white/55 text-sm leading-relaxed mb-5 max-w-xs">
                Professional GPS tracking systems for vehicles, fleets, and assets. Proudly serving Midnapore and Eastern India since November 2016.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919933554946"
                  className="flex items-center gap-1.5 bg-white/8 hover:bg-white/15 text-white/80 hover:text-white rounded-lg px-3 py-1.5 text-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-green-400" /> Call Us
                </a>
                <a
                  href="https://wa.me/919933554946"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-white/8 hover:bg-white/15 text-white/80 hover:text-white rounded-lg px-3 py-1.5 text-xs transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-green-400" /> WhatsApp
                </a>
                <a
                  href="mailto:flytrackgps@gmail.com"
                  className="flex items-center gap-1.5 bg-white/8 hover:bg-white/15 text-white/80 hover:text-white rounded-lg px-3 py-1.5 text-xs transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-green-400" /> Email Us
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <div
                className="text-[10px] text-white/35 uppercase tracking-widest mb-4"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Quick Links
              </div>
              <ul className="space-y-2.5">
                {NAV_LINKS.map(link => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className="text-white/60 text-sm hover:text-green-300 transition-colors flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3 h-3 text-accent/60" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div
                className="text-[10px] text-white/35 uppercase tracking-widest mb-4"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Contact Info
              </div>
              <div className="space-y-3.5">
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <div className="text-white/60 text-sm">
                    <a href="tel:+919933554946" className="block hover:text-white transition-colors">+91 9933554946</a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <a href="https://wa.me/919933554946" target="_blank" rel="noopener noreferrer" className="text-white/60 text-sm hover:text-white transition-colors">
                    WhatsApp Chat
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <a href="mailto:flytrackgps@gmail.com" className="text-white/60 text-sm hover:text-white transition-colors">
                    flytrackgps@gmail.com
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-white/60 text-sm leading-relaxed">
                    Mandal Complex,<br />
                    Midnapore Town, WB 721102
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-white/35 text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              © 2016–2026 FlyTrack GPS Technology. All rights reserved.
            </div>
            <div className="text-white/25 text-xs">
              GPS Tracking Systems Sales & Services — Midnapore, West Bengal
            </div>
          </div>
        </div>
      </footer>

      {/* ════════════════════ FLOATING WHATSAPP BUTTON ════════════════════ */}
      <a
        href="https://wa.me/919933554946"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

    </div>
  );
}
