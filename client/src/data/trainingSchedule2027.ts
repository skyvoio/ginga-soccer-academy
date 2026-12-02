export type TrainingSessionType = "skills" | "shooting" | "gingafit";

export interface TrainingSession {
  time: string;
  program: string;
  audience: string;
  type: TrainingSessionType;
}

export interface TrainingDay {
  day: string;
  sessions: TrainingSession[];
}

export const trainingSchedule2027: TrainingDay[] = [
  {
    day: "Monday",
    sessions: [
      { time: "5:00–6:30 PM", program: "Skills", audience: "2018/2019", type: "skills" },
    ],
  },
  {
    day: "Tuesday",
    sessions: [
      { time: "5:00–6:30 PM", program: "Skills", audience: "2015/2017", type: "skills" },
      { time: "6:30–7:30 PM", program: "GingaFit", audience: "Ages 7–15", type: "gingafit" },
    ],
  },
  {
    day: "Thursday",
    sessions: [
      { time: "5:00–6:30 PM", program: "Shooting", audience: "Ages 9–14", type: "shooting" },
      { time: "6:30–8:00 PM", program: "Skills", audience: "2012/2014", type: "skills" },
      { time: "8:00–9:30 PM", program: "Skills", audience: "2009/2011", type: "skills" },
    ],
  },
];

export const trainingSessionTypes: { type: TrainingSessionType; label: string }[] = [
  { type: "skills", label: "Skills" },
  { type: "shooting", label: "Shooting" },
  { type: "gingafit", label: "GingaFit" },
];
