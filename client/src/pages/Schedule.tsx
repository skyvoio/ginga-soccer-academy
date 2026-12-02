import { motion } from "framer-motion";
import { Clock, MapPin, AlertCircle } from "lucide-react";
import {
  trainingSchedule2027,
  trainingSessionTypes,
  type TrainingSessionType,
} from "@/data/trainingSchedule2027";

const typeColors: Record<TrainingSessionType, string> = {
  skills: "border-blue-500/50 bg-blue-500/5 text-blue-400",
  shooting: "border-amber-500/50 bg-amber-500/5 text-amber-500",
  gingafit: "border-purple-500/50 bg-purple-500/5 text-purple-400",
};

const typeDots: Record<TrainingSessionType, string> = {
  skills: "bg-blue-500",
  shooting: "bg-amber-500",
  gingafit: "bg-purple-500",
};

export default function Schedule() {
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
              2027 WEEKLY TIMETABLE
            </p>
            <h1
              className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter font-display"
              data-testid="text-schedule-title"
            >
              SCHEDULE
            </h1>
            <p className="mt-6 text-neutral-400 text-lg max-w-2xl">
              Explore the 2027 Ginga Training Programs. Contact us to register
              and confirm current pricing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-6 mb-12">
            {trainingSessionTypes.map((item) => (
              <div key={item.type} className="flex items-center gap-2 text-xs text-neutral-400">
                <div className={`w-2 h-2 rounded-full ${typeDots[item.type]}`} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trainingSchedule2027.map((day, dayIndex) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: dayIndex * 0.05 }}
                className="bg-[#171717] border border-white/5"
                data-testid={`schedule-day-${day.day.toLowerCase()}`}
              >
                <div className="p-4 border-b border-white/5">
                  <h3 className="text-xs font-bold tracking-[0.2em] text-white font-display">
                    {day.day.toUpperCase()}
                  </h3>
                </div>
                <div className="p-3 flex flex-col gap-2">
                  {day.sessions.map((session, sessionIndex) => (
                    <div
                      key={`${session.program}-${session.time}-${sessionIndex}`}
                      className={`p-3 border ${typeColors[session.type]} transition-all duration-300`}
                    >
                      <p className="text-[10px] font-mono opacity-70 mb-1 flex items-center gap-1">
                        <Clock size={9} />
                        {session.time}
                      </p>
                      <p className="text-xs font-bold">{session.program}</p>
                      <p className="text-[10px] opacity-50 mt-1">{session.audience}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#171717] border border-white/5 p-8 md:p-12">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <MapPin className="text-amber-500" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-2 font-display">
                  LOCATION
                </h3>
                <p className="text-neutral-400 text-sm">
                  1197 Union Street, Unit 5, Kitchener, Ontario
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <AlertCircle className="text-amber-500" size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-2 font-display">
                  IMPORTANT NOTICE
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  This is the 2027 weekly training schedule. Private sessions remain available by appointment, and other program dates may vary. Please contact{" "}
                  <a href="mailto:info@gingasoccer.ca" className="text-amber-500 hover:text-amber-400 transition-colors">
                    info@gingasoccer.ca
                  </a>{" "}
                  for scheduling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
