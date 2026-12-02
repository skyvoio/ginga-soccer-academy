import { create } from "zustand";
import newsPDCampImg from "@assets/optimized/pd-camp.webp";
import octoberPdDayCampImg from "@assets/optimized/pd-day-camp-oct-26.webp";
import portugalChallengeCupImg from "@assets/optimized/challenge-cup-march-2027.webp";
import gingaTrainingPrograms2027Img from "@assets/optimized/ginga-training-programs-2027.webp";
import newsDiagoImg from "@assets/Ginga_Diago_1782776302853.jpeg";
import turfNewsImg from "@assets/optimized/turf-rental-wide.webp";
import newsCoachImg from "@assets/Ginga_News_ND_with_Coach_Raf_Amora_FC_1773867574215.jpeg";
import petraImg from "@assets/Petra_Bandula_1773607422405.jpeg";
import viktoriaImg from "@assets/Viktoria_Brodar_1773607422405.jpeg";
import diagoImg from "@assets/Diago_Delgado_1773607422404.jpeg";
import lucasDiasImg from "@assets/Lucas_Dias__1773607422405.jpeg";
import polImg from "@assets/Pol_Rivera_1773607422405.jpeg";
import lucasArecoImg from "@assets/Lucas_Areco_1773607422404.jpeg";
import carterImg from "@assets/Carter_Tavares_1773607422404.jpeg";

export interface ContentBlock {
  key: string;
  label: string;
  value: string;
}

export interface RisingStar {
  id: string;
  name: string;
  position: string;
  club: string;
  bio: string;
  image: string;
}

export interface MediaItem {
  id: string;
  title: string;
  category: "Training" | "Matches" | "International Trips" | "Interviews" | "International";
  type: "image" | "video" | "photo";
  image: string;
  videoUrl?: string;
}

export interface NewsPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  imageFit?: "cover" | "contain";
  ctaHref?: string;
  ctaLabel?: string;
  link?: string;
}

export interface Registration {
  id: string;
  name: string;
  program: string;
  status: "Pending" | "Confirmed";
  payment: "Unpaid" | "Paid";
  date: string;
}

interface AdminState {
  contentBlocks: ContentBlock[];
  risingStars: RisingStar[];
  media: MediaItem[];
  news: NewsPost[];
  registrations: Registration[];

  updateContentBlock: (key: string, value: string) => void;

  addRisingStar: (star: Omit<RisingStar, "id">) => void;
  updateRisingStar: (id: string, data: Omit<RisingStar, "id">) => void;
  removeRisingStar: (id: string) => void;

  addMedia: (item: Omit<MediaItem, "id">) => void;
  removeMedia: (id: string) => void;

  addNews: (post: Omit<NewsPost, "id">) => void;
  removeNews: (id: string) => void;

  toggleRegistrationStatus: (id: string) => void;
  togglePaymentStatus: (id: string) => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  contentBlocks: [
    { key: "home_hero_tagline", label: "Home — Hero Tagline", value: "Train Like The World Is Watching." },
    { key: "home_hero_sub", label: "Home — Hero Subtitle", value: "Premium soccer training for athletes who demand more. Based in Kitchener, Ontario." },
    { key: "programs_intro", label: "Programs — Intro Text", value: "From private coaching to competitive camps, find the program that matches your ambition." },
    { key: "justplay_desc", label: "Programs — Justplay Description", value: "120 minute Specialized conditioning to enhance Soccer I.Q. speed, stamina, and on-field agility." },
    { key: "group_desc", label: "Programs — Group Session Description", value: "Small group training to improve teamwork, positioning, and competitive play." },
    { key: "private_desc", label: "Programs — Private Session Description", value: "One-on-one intensive training focused on individual technique and tactical understanding." },
    { key: "march_camp_desc", label: "Camps — March Break Description", value: "Five-day intensive training camp during March Break. Full-day programming from 9am to 4pm. Space is limited — register early to secure your spot." },
    { key: "summer_camp_promo", label: "Camps — Summer Camp Promo Text", value: "Book all 4 weeks and get 1 week FREE, or book 3 weeks and save $150." },
    { key: "christmas_camp_desc", label: "Camps — Christmas Camp Description", value: "End-of-year intensive camp over 3 days. Perfect for maintaining peak performance and finishing the year strong." },
    { key: "about_tagline", label: "About — Page Tagline", value: "Built on love for the game. Rooted in Brazilian football culture." },
    { key: "contact_address", label: "Contact — Address", value: "1197 Union Street, Unit 5, Kitchener, Ontario" },
    { key: "contact_email", label: "Contact — Email", value: "info@gingasoccer.ca" },
  ],

  updateContentBlock: (key, value) =>
    set((state) => ({
      contentBlocks: state.contentBlocks.map((b) => (b.key === key ? { ...b, value } : b)),
    })),

  risingStars: [
    { id: "rs1", name: "Petra Bandula", position: "Attacker", club: "University of Missouri / Croatia Youth National Team", bio: "Dynamic attacker competing at the college level while representing Croatia at the youth national team level.", image: petraImg },
    { id: "rs2", name: "Viktoria Brodar", position: "Attacker", club: "Croatia Youth National Team", bio: "Skilled attacker representing Croatia at the youth international level.", image: viktoriaImg },
    { id: "rs3", name: "Diago Delgado", position: "Attacker", club: "Rio Ave FC", bio: "Rising star attacker developing at Rio Ave FC in Portugal.", image: diagoImg },
    { id: "rs4", name: "Lucas Dias", position: "Attacker", club: "Sporting Portugal", bio: "Technical forward with vision developing at Sporting CP.", image: lucasDiasImg },
    { id: "rs5", name: "Pol Rivera Lopez", position: "Attacker", club: "RCD Espanyol de Barcelona", bio: "Creative playmaker developing with Espanyol's academy.", image: polImg },
    { id: "rs6", name: "Lucas Areco", position: "Attacker", club: "ASDC Gozzano, Italy", bio: "Dynamic young talent competing professionally in Italy with ASDC Gozzano.", image: lucasArecoImg },
    { id: "rs7", name: "Carter Tavares", position: "Attacker", club: "Creighton University", bio: "Talented attacker competing at the collegiate level with Creighton University.", image: carterImg },
  ],
  media: [
    { id: "m1", title: "Adjusting to Playing Soccer Abroad", category: "Interviews", type: "video", image: "https://img.youtube.com/vi/Fsn6Q_pUzSE/maxresdefault.jpg", videoUrl: "https://www.youtube.com/embed/Fsn6Q_pUzSE" },
    { id: "m2", title: "F2FC at Old Trafford", category: "Matches", type: "video", image: "https://img.youtube.com/vi/UViTPSRWKBg/maxresdefault.jpg", videoUrl: "https://www.youtube.com/embed/UViTPSRWKBg" },
    { id: "m3", title: "Wembley Cup Final 2018", category: "Matches", type: "video", image: "https://img.youtube.com/vi/AjZ_nZuuObo/maxresdefault.jpg", videoUrl: "https://www.youtube.com/embed/AjZ_nZuuObo" },
    { id: "m4", title: "Public Pannas in Portugal", category: "International", type: "video", image: "https://img.youtube.com/vi/jLIM0LSd9PE/maxresdefault.jpg", videoUrl: "https://www.youtube.com/embed/jLIM0LSd9PE" },
    { id: "m5", title: "Diago Delgado Returns Home to Train with Ginga", category: "Interviews", type: "photo", image: newsDiagoImg },
  ],
  news: [
    {
      id: "n12",
      title: "2027 Ginga Training Programs Schedule Now Open for Registration",
      date: "Dec 2, 2026",
      excerpt: "Registration is now open for the 2027 Ginga Training Programs. Weekly Skills, GingaFit, and Shooting sessions run Monday, Tuesday, and Thursday in Kitchener-Waterloo.",
      content: `Registration is now open for the 2027 Ginga Training Programs at the Ginga Elite Training Facility in Kitchener-Waterloo.

### Monday

• **Skills** — 5:00–6:30 PM — 2018/2019

### Tuesday

• **Skills** — 5:00–6:30 PM — 2015/2017
• **GingaFit** — 6:30–7:30 PM — Ages 7–15

### Thursday

• **Shooting** — 5:00–6:30 PM — Ages 9–14
• **Skills** — 6:30–8:00 PM — 2012/2014
• **Skills** — 8:00–9:30 PM — 2009/2011

To register and confirm current pricing, email info@gingasoccer.ca.`,
      image: gingaTrainingPrograms2027Img,
      imageFit: "contain",
      ctaHref: "mailto:info@gingasoccer.ca?subject=2027%20Ginga%20Training%20Programs%20Registration",
      ctaLabel: "Email to Register",
    },
    {
      id: "n11",
      title: "Ginga 2015 & 2016 Teams Set to Compete in Portugal’s Prestigious Challenge Cup in March 2027",
      date: "Dec 2, 2026",
      excerpt: "Ginga Soccer Academy’s 2015 and 2016 squads will travel to Portugal in March 2027 to compete in the Challenge Cup—testing their skills against top European academies including FC Porto, SL Benfica, Sporting CP, and Atlético Madrid.",
      content: `Ginga Soccer Academy is proud to announce that our 2015 and 2016 teams will be traveling to Portugal in March 2027 to compete in the renowned Challenge Cup.

Organized through our official partner Challenge Cup Tournaments, this elite international competition brings together some of the biggest youth academies in Europe. Regular participating clubs include Portuguese powerhouses FC Porto, SL Benfica, Sporting CP, SC Braga, Vitória SC, FC Famalicão, Rio Ave FC, and Boavista FC, alongside major international clubs such as Atlético Madrid, Sevilla FC, Real Betis, Rayo Vallecano, RC Celta Vigo, RC Deportivo Coruña, Blackburn Rovers, and Norwich City.

Competing in the Challenge Cup gives our athletes direct exposure to high-level European tempo, tactical discipline, and international competition—reinforcing Ginga’s commitment to building legitimate pathways into European football.

Stay tuned for roster updates, training camp prep, and fundraising details leading up to March 2027.`,
      image: portugalChallengeCupImg,
    },
    {
      id: "n10",
      title: "Ginga PD Day Camp — October 26: Sign Up Now",
      date: "Oct 23, 2026",
      excerpt: "Spend the PD day on the pitch. Join us October 26, 9 a.m.–3 p.m., for dribbling, first touch, and 1v1 training. Member and non-member rates available.",
      content: "Make the most of the upcoming PD day with Ginga Soccer. Our one-day camp runs Monday, October 26, from 9:00 a.m. to 3:00 p.m.\n\n### Camp Details\n\n• **Date** — Monday, October 26\n• **Time** — 9:00 a.m.–3:00 p.m.\n• **Member price** — $113\n• **Non-member price** — $169.50\n\n### Skills You'll Work On\n\n• Dribbling\n• Ball control and first touch\n• 1v1 play\n\nBuild confidence on the ball, sharpen your technique, and put your skills to work in 1v1 situations. For sign-up information, contact us at info@gingasoccer.ca.",
      image: octoberPdDayCampImg,
    },
    {
      id: "n9",
      title: "Historic Opportunity: Ginga Soccer Academy Announces Exclusive Partnership with European Football Club",
      date: "Aug 10, 2026",
      excerpt: "Ginga Soccer Academy is now the EXCLUSIVE PARTNER of a football club in the Porto region of Portugal — opening direct, legitimate pathways into European football for our athletes.",
      content: "It is with great pride and excitement that we officially announce a massive milestone for Ginga Soccer Academy. My longtime friend and trusted partner in Portugal has officially become the owner of a football club in the Porto region of Portugal!\n\nGinga Soccer Academy is now the EXCLUSIVE PARTNER of the club.\n\nThink of this like Cesc Fàbregas' journey with Como 1907 in Italy — taking over a 5th-division club with a bold vision, building from the ground up, and creating something truly special in European football.\n\n### What Does This Mean for Our Players & Families?\n\nThis partnership opens direct, legitimate pathways into European football for our athletes. Moving forward, Ginga players will benefit from:\n\n• **International Training Camps in Portugal** — Train in Europe and experience elite football culture firsthand.\n• **Official European Trials for standout players** — Get seen by coaches and scouts on the other side of the Atlantic.\n• **A Direct Pathway to Europe** — We will bring our kids over exclusively for growth and opportunities.\n\n*\"Our mission has always been to elevate our players to their highest potential. Having a direct, exclusive connection to a club owner in Europe gives our athletes a genuine bridge to international football that few academies can offer.\"* — Coach Kevin\n\nThis is only the beginning. Stay tuned for more details on how your athlete can be part of this historic opportunity.",
      image: "/pedroucos-partnership.jpeg",
    },
    {
      id: "n8",
      title: "A New King of the Pitch: Theo Clarke Crowned Ginga 1v1 Champion",
      date: "Aug 6, 2026",
      excerpt: "After a grueling series of intense matchups, Theo Clarke has emerged as the winner of the latest Ginga 1v1 Tournament — showcasing the relentless work rate, technical mastery, and ice-cold finishing that define the Ginga way.",
      content: "The dust has settled, the lights have dimmed, and after a grueling series of intense matchups, a new champion has emerged at the Ginga Elite Training Grounds.\n\nWe are thrilled to officially announce Theo Clarke as the winner of the latest Ginga 1v1 Tournament!\n\n### The Path to Glory\n\nThe Ginga 1v1 Tournament was designed to test everything a player has in their locker: raw technical ability, defensive resilience, quick decision-making, and most importantly, the Ginga—that creative rhythm and sway that separates good players from elite ones.\n\nThis weekend's showdown brought together some of the most technically gifted athletes in the region. Every match was a high-stakes battle of wits and footwork, with zero room to hide on the pitch.\n\nThrough every round, Theo showcased an incredible blend of tactical patience and explosive attacking flair. Whether it was shutting down opponents in tight spaces or executing flawless finishes under pressure, Theo proved exactly what it means to train and play the Ginga way.\n\n### What Makes a 1v1 Champion?\n\nWinning a 1v1 tournament requires a unique mentality. It's just you and your opponent.\n\nTheo's performance stood out because of his:\n\n• **Relentless Work Rate** — Never giving up on a 50/50 ball.\n• **Technical Mastery** — Keeping the ball glued to his feet in the most high-pressure situations.\n• **Ice-Cold Finishing** — Making the most of every single attacking opportunity.\n\nCongratulations, Theo, on an absolutely well-deserved victory. You've set the standard for the next generation of competitors coming through our doors!\n\n### Are You Ready to Step Up?\n\nDo you have what it takes to challenge the champion? The Ginga 1v1 Tournament will return soon, and we are always looking for the next player ready to prove themselves on the pitch.\n\n• **Stay Connected** — Follow us on Instagram @gingasoccerinc for highlights of Theo's winning run and updates on our next tournament dates.\n• **Train Like a Pro** — Want to sharpen your skills before the next showdown? Check out our elite training programs at gingasoccer.ca.\n\nWelcome to the club, Theo. The pitch is yours!",
      image: "/theo-1v1-champion.jpeg",
    },
    {
      id: "n7",
      title: "Portugal or Croatia? Coach Kevin De Serpa Caught in a World Cup Family Rivalry!",
      date: "Jul 2, 2026",
      excerpt: "When Croatia faced Portugal in a high-stakes World Cup knockout clash right here in Toronto, Ginga Soccer founder Kevin De Serpa found the ultimate football rivalry right at his own dinner table.",
      content: "### A House Divided for the World Cup\n\nThe atmosphere in Toronto was electric as Portugal and Croatia clashed in a massive World Cup knockout game. But while thousands of fans filled the streets waving flags, the real tension was brewing inside the household of Ginga Soccer Academy founder, Kevin De Serpa.\n\nKevin—a former Canadian youth international with deep Portuguese roots who played professionally across Brazil, Portugal, and Norway—found himself caught directly in the middle of a friendly domestic standoff. The reason? His wife, Nancy, is a proud Croat from Bosnia and Herzegovina!\n\n### \"We Might Have to Watch in Separate Rooms!\"\n\nInterviewed by journalist Vedran Babić for Sportklub ahead of the monumental fixture, Kevin laughed about the lighthearted family dynamic and the playful banter taking over their home. With his parents fiercely supporting Portugal and his wife standing firm behind the Vatreni, keeping the peace meant navigating some serious football diplomacy.\n\n\"We might have to watch the game in separate rooms,\" Kevin joked during the interview. \"It's easier that way—keeps the peace!\"\n\n### Bringing Global Experience Home\n\nBeyond the household banter, the match highlighted the incredible intersection of football cultures that defines Ginga Soccer Academy. Having trained and played within both South American and European elite environments, Kevin continues to infuse that multicultural, world-class tactical eye into coaching the rising stars of the Kitchener-Waterloo region.\n\nNo matter the final score on the pitch, the De Serpa household experienced a true World Cup spectacle to remember!\n\n---\n*Who were you rooting for in the big match? Drop your predictions and thoughts below! ⚽🇵🇹🇭🇷*",
      image: "/kevin-worldcup-sportklub.png",
      link: "https://sportklub.n1info.hr/nogomet/fifa-world-cup/video-obiteljski-spektakl-u-torontu-hrvatica-i-portugalac-na-suprotnim-stranama/",
    },
    {
      id: "n6",
      title: "Rising Star Returns Home: Diago Delgado Back in Canada to Train with Kevin De Serpa",
      date: "Jun 29, 2026",
      excerpt: "Diago Delgado is back on Canadian soil, linking up with coach Kevin De Serpa and inspiring the next generation at Ginga Soccer Academy.",
      content: "The local soccer community is buzzing with excitement as one of its brightest talents, Diago Delgado, has officially returned to Canadian soil. The rising star is back home for an intensive training stint, linking up with renowned elite coach and former professional player Kevin De Serpa, while also taking time to give back to the grassroots community that helped shape his journey.\n\nDelgado, whose career has been skyrocketing overseas, is using this return home to sharpen his tools and refine his game. Known for his tactical acumen and high-intensity player development programs, De Serpa's training sessions are designed to push top-tier athletes to their absolute limits.\n\n\"It's great to be back home where it all started,\" Delgado said during a break between training sessions. \"Working with Kevin is always intense, but it's exactly what I need to stay sharp and keep pushing my boundaries.\"\n\nDelgado also made a special guest appearance at Ginga Soccer, surprising a group of young aspiring players. He spent hours speaking with the youth players, sharing invaluable insights about the discipline required to play at the highest levels, and jumping into a few skill drills. For the kids at Ginga, seeing someone who walked the same paths they are currently on achieve such success was nothing short of monumental.",
      image: newsDiagoImg,
    },
    {
      id: "n5",
      title: "GiNGA PD Camp — May 29",
      date: "May 21, 2026",
      excerpt: "Only 20 spots available. Join us May 29th from 9am–3pm for a full-day PD Day training camp.",
      content: "Only 20 spots available. Join us May 29th from 9am–3pm for a full-day PD Day training camp. High-intensity coaching, skill development, and competitive play — all in one day. Don't miss your chance to train with the Ginga Academy coaching staff. Register now before spots fill up.",
      image: newsPDCampImg,
    },
    {
      id: "n1",
      title: "Summer 2026 Camp Registration Now Open",
      date: "Mar 1, 2026",
      excerpt: "Secure your spot for the most intensive summer training experience in the region.",
      content: "Secure your spot for the most intensive summer training experience in the region. Our summer camps run weekly throughout August with professional coaching staff.",
       image: "/summer-camp.jpg",
    },
    {
      id: "n3",
      title: "Ginga Soccer Providing Soccer Experiences Abroad in Portugal",
      date: "Feb 15, 2026",
      excerpt: "Ginga Soccer Academy continues to open doors for players, creating elite soccer experiences on the international stage in Portugal.",
      content: "Ginga Soccer Academy continues to open doors for players, creating elite soccer experiences on the international stage in Portugal. Our players have had the opportunity to train, compete, and develop alongside top European clubs, gaining invaluable exposure and experience that shapes their future in the game.",
      image: newsCoachImg,
    },
    {
      id: "n4",
      title: "New Turf Facility Upgrade Complete",
      date: "Feb 10, 2026",
      excerpt: "State-of-the-art turf installation brings FIFA-quality playing surface to Kitchener.",
      content: "Our facility upgrade is complete. The new FIFA-quality turf provides an elite training surface for all our programs.",
      image: turfNewsImg,
    },
  ],
  registrations: [
    { id: "r1", name: "Petra Bandula", program: "Group Session", status: "Confirmed", payment: "Paid", date: "2026-02-15" },
    { id: "r2", name: "Viktoria Brodar", program: "Private Session", status: "Confirmed", payment: "Paid", date: "2026-02-18" },
    { id: "r3", name: "Diago Delgado", program: "March Break Camp", status: "Pending", payment: "Unpaid", date: "2026-02-20" },
    { id: "r4", name: "Lucas Martinez", program: "Group Session", status: "Pending", payment: "Unpaid", date: "2026-02-22" },
    { id: "r5", name: "Sofia Chen", program: "Justplay", status: "Confirmed", payment: "Paid", date: "2026-02-25" },
    { id: "r6", name: "Amir Hassan", program: "Summer Camp", status: "Pending", payment: "Unpaid", date: "2026-02-28" },
    { id: "r7", name: "Emma Wilson", program: "Private Session", status: "Confirmed", payment: "Unpaid", date: "2026-03-01" },
    { id: "r8", name: "Kai Nakamura", program: "GingaFit", status: "Pending", payment: "Unpaid", date: "2026-03-02" },
  ],

  addRisingStar: (star) =>
    set((state) => ({
      risingStars: [...state.risingStars, { ...star, id: `rs${Date.now()}` }],
    })),
  updateRisingStar: (id, data) =>
    set((state) => ({
      risingStars: state.risingStars.map((s) => (s.id === id ? { ...s, ...data } : s)),
    })),
  removeRisingStar: (id) =>
    set((state) => ({
      risingStars: state.risingStars.filter((s) => s.id !== id),
    })),

  addMedia: (item) =>
    set((state) => ({
      media: [...state.media, { ...item, id: `m${Date.now()}` }],
    })),
  removeMedia: (id) =>
    set((state) => ({
      media: state.media.filter((m) => m.id !== id),
    })),

  addNews: (post) =>
    set((state) => ({
      news: [{ ...post, id: `n${Date.now()}` }, ...state.news],
    })),
  removeNews: (id) =>
    set((state) => ({
      news: state.news.filter((n) => n.id !== id),
    })),

  toggleRegistrationStatus: (id) =>
    set((state) => ({
      registrations: state.registrations.map((r) =>
        r.id === id ? { ...r, status: r.status === "Pending" ? "Confirmed" : "Pending" } : r
      ),
    })),
  togglePaymentStatus: (id) =>
    set((state) => ({
      registrations: state.registrations.map((r) =>
        r.id === id ? { ...r, payment: r.payment === "Unpaid" ? "Paid" : "Unpaid" } : r
      ),
    })),
}));
