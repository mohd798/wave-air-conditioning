import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  CalendarCheck,
  Clock,
  Droplets,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Star,
  ThumbsUp,
  Wind,
  Wrench,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Wrench,
    title: "AC Repair & Diagnostics",
    description:
      "Fast diagnosis and expert repair for all major AC brands. Same-day service available.",
  },
  {
    icon: Wind,
    title: "AC Installation",
    description:
      "Professional installation of split and window ACs with precision and care.",
  },
  {
    icon: Droplets,
    title: "AC Gas Refilling",
    description:
      "Refrigerant refill with genuine gas ensuring optimal cooling performance.",
  },
  {
    icon: CalendarCheck,
    title: "Annual Maintenance (AMC)",
    description:
      "Yearly maintenance packages for worry-free, peak AC performance all year.",
  },
];

const WHY_CHOOSE = [
  { icon: CalendarCheck, text: "7 days a week service" },
  { icon: Award, text: "Trained & certified technicians" },
  { icon: ThumbsUp, text: "Transparent pricing" },
  { icon: Layers, text: "All AC brands covered" },
  { icon: RotateCcw, text: "30-day service warranty" },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    location: "Rohini, Delhi",
    quote:
      "Very fast service! Technician came within 45 minutes and fixed my AC cooling problem. Highly recommended!",
    initials: "RS",
  },
  {
    name: "Imran Khan",
    location: "Karol Bagh, Delhi",
    quote:
      "Professional staff and polite behavior. AC installation was done perfectly. Great service!",
    initials: "IK",
  },
  {
    name: "Pooja Verma",
    location: "Pitampura, Delhi",
    quote:
      "Best AC service in Delhi! Same day visit and problem solved immediately. Thank you Wave AC!",
    initials: "PV",
  },
  {
    name: "Amit Gupta",
    location: "Model Town, Delhi",
    quote:
      "Excellent service at affordable price. The technician was very skilled and explained everything clearly.",
    initials: "AG",
  },
  {
    name: "Neha Singh",
    location: "Civil Lines, Delhi",
    quote:
      "Called them in the morning and technician reached by afternoon. Very impressed with the quick response!",
    initials: "NS",
  },
  {
    name: "Danish Ali",
    location: "Sadar Bazar, Delhi",
    quote:
      "Trusted service provider. Regular AMC customer and always satisfied with their work quality.",
    initials: "DA",
  },
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {STAR_KEYS.map((k) => (
        <Star key={k} className="w-4 h-4 fill-star text-star" />
      ))}
    </div>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleBookService = () => {
    setMobileOpen(false);
    window.location.hash = "#contact";
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg leading-tight text-foreground">
                WAVE AIR CONDITIONING SERVICES
              </div>
              <div className="text-xs text-muted-foreground">Delhi</div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}.link`}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              data-ocid="header.book_service.button"
              className="bg-primary text-white hover:bg-brand-dark ml-2"
            >
              <a href="#contact">Book Service</a>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.mobile_menu.toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-foreground hover:text-primary py-1"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleBookService}
            data-ocid="nav.mobile_book.button"
            className="inline-flex items-center justify-center rounded-md bg-primary text-white hover:bg-brand-dark w-full mt-2 h-10 px-4 text-sm font-medium transition-colors"
          >
            Book Service
          </button>
        </div>
      )}
    </header>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    serviceType: "",
    message: "",
  });

  const handleWhatsApp = () => {
    if (!form.name || !form.phone || !form.serviceType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const msg = `Hello Wave Air Conditioning Services!%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AService: ${encodeURIComponent(form.serviceType)}%0AMessage: ${encodeURIComponent(form.message || "N/A")}`;
    window.open(`https://wa.me/919871984736?text=${msg}`, "_blank");
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
      <div>
        <Label
          htmlFor="contact-name"
          className="text-sm font-medium mb-1 block"
        >
          Full Name *
        </Label>
        <Input
          id="contact-name"
          data-ocid="contact.name.input"
          placeholder="Your full name"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          required
        />
      </div>
      <div>
        <Label
          htmlFor="contact-phone"
          className="text-sm font-medium mb-1 block"
        >
          Phone Number *
        </Label>
        <Input
          id="contact-phone"
          data-ocid="contact.phone.input"
          placeholder="+91 XXXXXXXXXX"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          required
        />
      </div>
      <div>
        <Label
          htmlFor="contact-service"
          className="text-sm font-medium mb-1 block"
        >
          Service Needed *
        </Label>
        <Select
          value={form.serviceType}
          onValueChange={(v) => setForm((p) => ({ ...p, serviceType: v }))}
        >
          <SelectTrigger
            id="contact-service"
            data-ocid="contact.service.select"
          >
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AC Repair">AC Repair</SelectItem>
            <SelectItem value="AC Installation">AC Installation</SelectItem>
            <SelectItem value="Gas Refilling">Gas Refilling</SelectItem>
            <SelectItem value="AMC">Annual Maintenance (AMC)</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label
          htmlFor="contact-message"
          className="text-sm font-medium mb-1 block"
        >
          Message
        </Label>
        <Textarea
          id="contact-message"
          data-ocid="contact.message.textarea"
          placeholder="Describe your AC issue or requirement..."
          rows={4}
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
        />
      </div>
      <Button
        type="button"
        data-ocid="contact.whatsapp_form.button"
        onClick={handleWhatsApp}
        className="w-full bg-green-500 hover:bg-green-600 text-white"
      >
        <MessageCircle className="w-4 h-4 mr-2" /> Send on WhatsApp
      </Button>
    </form>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Top utility bar */}
      <div className="bg-primary text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>
              Call Us:{" "}
              <a
                href="tel:+919871984736"
                className="font-semibold hover:underline"
              >
                +91 98719 84736
              </a>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Mon–Sun: 10:00 AM – 8:00 PM</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[600px] flex items-center"
        style={{
          backgroundImage: `url('/assets/generated/hero-ac-technician.dim_1400x700.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 bg-primary/90 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <ShieldCheck className="w-3.5 h-3.5" /> Delhi's Trusted AC Experts
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Delhi's Most Trusted{" "}
              <span className="text-brand-light">AC Service</span> Experts
            </h1>
            <p className="text-white/85 text-base sm:text-lg mb-8 leading-relaxed">
              Fast, reliable AC repair, installation & maintenance. Serving all
              areas of Delhi.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                data-ocid="hero.whatsapp.button"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6"
              >
                <a
                  href="https://wa.me/919871984736"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Us
                </a>
              </Button>
              <Button
                asChild
                data-ocid="hero.call.button"
                variant="outline"
                className="border-white text-white hover:bg-white/10 font-semibold px-6"
              >
                <a href="tel:+919871984736">
                  <Phone className="w-4 h-4 mr-2" /> Call Now
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              Our Professional AC Services
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Comprehensive air conditioning solutions for homes and businesses
              across Delhi.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                data-ocid={`services.item.${i + 1}`}
                className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-light flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-16 lg:py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-xl overflow-hidden shadow-card"
            >
              <img
                src="/assets/uploads/f18f7a70-8e9a-4b72-bcb4-fe3f37fe2e7b-1.png"
                alt="Wave Air Conditioning Services Technician"
                className="w-full h-80 lg:h-[420px] object-cover object-top"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Why Choose Wave Air Conditioning Services?
              </h2>
              <p className="text-muted-foreground mb-8">
                We combine speed, expertise, and honest pricing to give you the
                best AC service experience in Delhi.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow-xs"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              What Our Customers Say
            </h2>
            <p className="text-muted-foreground">
              Real feedback from satisfied customers across Delhi.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
                data-ocid={`testimonials.item.${i + 1}`}
                className="bg-white border border-border rounded-xl p-6 shadow-card"
              >
                <StarRating />
                <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-primary">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              Contact Us Today!
            </h2>
            <p className="text-muted-foreground">
              Book your service now or reach out with any questions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-card"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">
                Contact Details
              </h3>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Phone</div>
                    <a
                      href="tel:+919871984736"
                      data-ocid="contact.phone.link"
                      className="text-primary hover:underline"
                    >
                      +91 98719 84736
                    </a>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      Owner: Mohammad Dilshad
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Address</div>
                    <div className="text-muted-foreground text-sm">
                      Atmaram Katra, Bara Hindu Rao
                      <br />
                      Landmark: Ismail Marg
                      <br />
                      Delhi - 110006
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      Working Hours
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Monday – Sunday: 10:00 AM – 8:00 PM
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Button
                  asChild
                  data-ocid="contact.whatsapp.button"
                  className="bg-green-500 hover:bg-green-600 text-white flex-1"
                >
                  <a
                    href="https://wa.me/919871984736"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Us
                  </a>
                </Button>
                <Button
                  asChild
                  data-ocid="contact.call.button"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/5 flex-1"
                >
                  <a href="tel:+919871984736">
                    <Phone className="w-4 h-4 mr-2" /> Call Now
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-card"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">
                Book a Service
              </h3>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <Wind className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white">
                    WAVE AIR CONDITIONING SERVICES
                  </div>
                  <div className="text-xs text-white/60">Delhi</div>
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Delhi's trusted AC repair, installation and maintenance service.
                Fast, reliable, and affordable.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Phone className="w-4 h-4 text-primary" />
                  <a
                    href="tel:+919871984736"
                    className="hover:text-white transition-colors"
                  >
                    +91 98719 84736
                  </a>
                </div>
                <div className="flex items-start gap-2 text-sm text-white/70">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Atmaram Katra, Bara Hindu Rao, Delhi - 110006</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Mon–Sun: 10 AM – 8 PM</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/50">
              <span>
                © {new Date().getFullYear()} Wave Air Conditioning Services. All
                rights reserved.
              </span>
              <span>
                Built with ❤️ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  caffeine.ai
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating action buttons (mobile) */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 md:hidden">
        <a
          href="https://wa.me/919871984736"
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="float.whatsapp.button"
          className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </a>
        <a
          href="tel:+919871984736"
          data-ocid="float.call.button"
          className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg hover:bg-brand-dark transition-colors"
          aria-label="Call"
        >
          <Phone className="w-6 h-6 text-white" />
        </a>
      </div>
    </div>
  );
}
