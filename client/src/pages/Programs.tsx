import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, Clock, Users, Dumbbell, MapPin, Calendar } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { trainingSchedule2027 } from "@/data/trainingSchedule2027";
import privateSessionImg from "@assets/optimized/private-session.webp";
import marchCampImg from "@assets/Ginga_March_Break_Camp_3_1773782160547.jpeg";
import turfRentalImg from "@assets/optimized/turf-rental.webp";
import turfRental2Img from "@assets/optimized/turf-rental-wide.webp";

type ProgramCategory = "TRAINING" | "CAMPS" | "RENTALS";
const summerCampImg = "/summer-camp.jpg";
const groupImg = "/group-training.jpg";

interface Program {
  id: string;
  category: ProgramCategory;
  title: string;
  price: string;
  details: string;
  description: string;
  icon: typeof Clock;
  image: string;
}

const programs: Program[] = [
  {
    id: "group",
    category: "TRAINING",
    title: "Group Session",
    price: "$50 + Tax",
    details: "90m Session",
    description:
      "Small group training to improve teamwork, positioning, and competitive play.",
    icon: Users,
    image: groupImg,
  },
  {
    id: "private",
    category: "TRAINING",
    title: "Private Session",
    price: "$175 + Tax",
    details: "2h Session",
    description:
      "One-on-one intensive training focused on individual technique and tactical understanding.",
    icon: Dumbbell,
    image: privateSessionImg,
  },
  {
    id: "march-camp",
    category: "CAMPS",
    title: "PD Day Camps",
    price: "$150 + Tax",
    details: "2027 dates to be announced",
    description:
      "Full-day PD Day training camps for motivated young players. Contact us for 2027 dates and registration details.",
    icon: Calendar,
    image: marchCampImg,
  },
  {
    id: "summer-camp",
    category: "CAMPS",
    title: "Summer Camp",
    price: "$500 + Tax / wk",
    details: "2027 dates to be announced",
    description:
      "Weekly intensive summer camps throughout August. Contact us for the 2027 schedule. Book all 4 weeks and get 1 week FREE, or book 3 weeks and save $150.",
    icon: Calendar,
    image: summerCampImg,
  },
  {
    id: "december-camp",
    category: "CAMPS",
    title: "Christmas Camp",
    price: "$300 + Tax",
    details: "Dec 28–30 | 3 Days",
    description:
      "End-of-year intensive camp over 3 days. Perfect for maintaining peak performance and finishing the year strong.",
    icon: Calendar,
    image: marchCampImg,
  },
  {
    id: "full-turf",
    category: "RENTALS",
    title: "Full Turf Rental",
    price: "$150 + Tax / hr",
    details: "Full Pitch · Field 2: 20×50",
    description:
      "Complete turf facility rental for teams, events, or private training sessions. Field 2 available at 20×50.",
    icon: MapPin,
    image: turfRentalImg,
  },
  {
    id: "three-quarter-turf",
    category: "RENTALS",
    title: "3/4 Turf Rental",
    price: "$100 + Tax / hr",
    details: "Three-Quarter Pitch",
    description:
      "Three-quarter pitch rental ideal for mid-size teams and training groups.",
    icon: MapPin,
    image: turfRental2Img,
  },
  {
    id: "mini-turf",
    category: "RENTALS",
    title: "Mini Turf Rental",
    price: "$60 + Tax / hr",
    details: "Mini Pitch",
    description:
      "Compact turf rental perfect for small group sessions and individual training.",
    icon: MapPin,
    image: turfRentalImg,
  },
];

const categories: { key: ProgramCategory; label: string }[] = [
  { key: "TRAINING", label: "Training Programs" },
  { key: "CAMPS", label: "Camps" },
  { key: "RENTALS", label: "Turf Rentals" },
];

export default function Programs() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-20">
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-amber-500 text-xs font-bold tracking-[0.3em] mb-4 font-display">
              OUR OFFERINGS
            </p>
            <h1
              className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter font-display"
              data-testid="text-programs-title"
            >
              PROGRAMS
            </h1>
            <p className="mt-6 text-neutral-400 text-lg max-w-2xl">
              From private coaching to competitive camps, find the program that
              matches your ambition.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-12 px-6" data-testid="section-2027-weekly-training">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="text-amber-500 text-xs font-bold tracking-[0.3em] mb-3 font-display">
                OPEN FOR REGISTRATION
              </p>
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight font-display">
                2027 Weekly Training
              </h2>
              <p className="text-neutral-400 text-sm mt-3">
                Contact us for current pricing and to register for a session.
              </p>
            </div>
            <a
              href="mailto:info@gingasoccer.ca?subject=2027%20Ginga%20Training%20Programs%20Registration"
              className="inline-flex items-center justify-center gap-2 border border-amber-500/50 text-amber-500 px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] hover:bg-amber-500 hover:text-black transition-colors"
              data-testid="link-register-2027-training"
            >
              Email to Register <ChevronRight size={14} />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trainingSchedule2027.map((day) => (
              <div
                key={day.day}
                className="bg-[#171717] border border-white/5 p-5"
                data-testid={`program-schedule-${day.day.toLowerCase()}`}
              >
                <h3 className="text-xs font-bold tracking-[0.2em] text-white font-display mb-4">
                  {day.day.toUpperCase()}
                </h3>
                <div className="space-y-3">
                  {day.sessions.map((session) => (
                    <div
                      key={`${session.program}-${session.time}`}
                      className="border-l-2 border-amber-500/60 pl-3 py-1"
                    >
                      <p className="text-xs text-neutral-400 font-mono flex items-center gap-2">
                        <Clock size={12} /> {session.time}
                      </p>
                      <p className="text-sm text-white font-semibold mt-1">
                        {session.program} <span className="text-neutral-400 font-normal">· {session.audience}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {categories.map((cat) => (
        <section key={cat.key} className="py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-[0.3em] text-amber-500 uppercase mb-8 font-display"
              data-testid={`text-category-${cat.key.toLowerCase()}`}
            >
              {cat.label}
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs
                .filter((p) => p.category === cat.key)
                .map((program, i) => (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                  >
                    <div
                      className="group relative bg-[#171717] border border-white/5 overflow-hidden transition-all duration-500 hover:border-amber-500/30"
                      data-testid={`card-program-${program.id}`}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={program.image}
                          alt={program.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-black/30 to-transparent" />
                        <span className="absolute top-4 right-4 text-[10px] font-bold tracking-[0.2em] text-amber-500 bg-black/60 backdrop-blur-sm px-3 py-1 font-display">
                          {program.category}
                        </span>
                      </div>

                      <div className="p-8">
                        <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2 group-hover:text-amber-500 transition-colors duration-300 font-display">
                          {program.title}
                        </h3>
                        <p className="text-3xl font-light text-white mb-4">
                          {program.price}
                        </p>
                        <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                          {program.description}
                        </p>

                        <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/5">
                          <p className="text-xs text-neutral-500 font-mono flex items-center gap-2">
                            <program.icon size={12} /> {program.details}
                          </p>
                          <Link
                            href="/booking"
                            onClick={() => trackEvent("booking_cta_clicked", {
                              location: "program_card",
                              program_id: program.id,
                            })}
                            className="text-xs font-bold tracking-[0.15em] text-amber-500 uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 flex-shrink-0"
                            data-testid={`link-book-${program.id}`}
                          >
                            BOOK NOW <ChevronRight size={12} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#171717] border border-white/5 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight font-display">
                READY TO START?
              </h3>
              <p className="text-neutral-400 mt-2">
                Book your first session and begin your journey to excellence.
              </p>
            </div>
            <Link
              href="/booking"
              onClick={() => trackEvent("booking_cta_clicked", { location: "programs_footer_cta" })}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black px-10 py-4 font-bold uppercase tracking-[0.15em] text-sm hover:from-amber-400 hover:to-amber-500 transition-all duration-300 flex-shrink-0"
              data-testid="link-programs-cta"
            >
              BOOK NOW <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
