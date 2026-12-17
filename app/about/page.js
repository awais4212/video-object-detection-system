
import Image from "next/image";
import Link from "next/link";

const members = [
  {
    name: "Muhammad Awais Hashmi",
    id: "IU09-0323-9058",
    role: "Group Member 01",
    initials: "AH",
    image: "/ah.jpg",
  },
  {
    name: "Muhammad Bilawal Lakho",
    id: "IU09-0323-9068",
    role: "Group Member 02",
    initials: "BL",
    image: "/bl.jpeg",
  },
//   {
//     name: "Rameen Shahid",
//     id: "IU09-0324-9090",
//     role: "Group Member 03",
//     initials: "RS",
//   },
//   {
//     name: "M Abdullah",
//     id: "IU09-0323-9054",
//     role: "Group Member 04",
//     initials: "MA",
//   },
//   {
//     name: "Hoorab Mustafa",
//     id: "IU09-0323-9069",
//     role: "Group Member 05",
//     initials: "HM",
//   },
];

const technologies = [
  {
    name: "Python",
    description: "Backend programming",
    icon: "python",
    color: "text-yellow-300",
    bg: "bg-yellow-400/10",
  },
  {
    name: "YOLOv8",
    description: "AI object detection",
    icon: "ai",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    name: "OpenCV",
    description: "Video frame processing",
    icon: "opencv",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    name: "FastAPI",
    description: "Backend API development",
    icon: "api",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    name: "Next.js",
    description: "Frontend development",
    icon: "next",
    color: "text-white",
    bg: "bg-white/10",
  },
  {
    name: "Tailwind CSS",
    description: "Interface styling",
    icon: "tailwind",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
];

function TechIcon({ type, className }) {
  const common = {
    className,
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
  };

  switch (type) {
    case "python":
      return (
        <svg {...common}>
          <path
            d="M23 5C14 5 14 9 14 14V19H25V21H9C5 21 3 24 3 31C3 38 6 41 12 41H17V34C17 29 20 26 25 26H34C38 26 40 23 40 19V14C40 8 35 5 29 5H23Z"
            fill="currentColor"
            opacity=".9"
          />
          <path
            d="M25 43C34 43 34 39 34 34V29H23V27H39C43 27 45 24 45 17C45 10 42 7 36 7H31V14C31 19 28 22 23 22H14C10 22 8 25 8 29V34C8 40 13 43 19 43H25Z"
            fill="currentColor"
            opacity=".55"
          />
          <circle cx="20" cy="12" r="2" fill="#070c17" />
          <circle cx="29" cy="36" r="2" fill="#070c17" />
        </svg>
      );

    case "ai":
      return (
        <svg {...common}>
          <rect
            x="9"
            y="9"
            width="30"
            height="30"
            rx="7"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M17 29L24 17L31 29M20 25H28M24 17V13M24 35V39M9 24H5M39 24H43M15 9V5M33 9V5M15 39V43M33 39V43"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "opencv":
      return (
        <svg {...common}>
          <path
            d="M4 24C9 15 16 10 24 10C32 10 39 15 44 24C39 33 32 38 24 38C16 38 9 33 4 24Z"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r="8"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>
      );

    case "api":
      return (
        <svg {...common}>
          <rect
            x="6"
            y="7"
            width="36"
            height="34"
            rx="7"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M13 17H35M13 24H28M13 31H32M33 22L37 24L33 26"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "next":
      return (
        <svg {...common}>
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M15 32V16L33 36M29 16V27"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg {...common}>
          <path
            d="M8 20C12 10 20 8 28 14C32 17 34 17 40 14C36 24 28 26 20 20C16 17 13 17 8 20Z"
            fill="currentColor"
          />
          <path
            d="M8 34C12 24 20 22 28 28C32 31 34 31 40 28C36 38 28 40 20 34C16 31 13 31 8 34Z"
            fill="currentColor"
            opacity=".65"
          />
        </svg>
      );

    default:
      return null;
  }
}

function ObjectiveIcon({ type }) {
  const icons = {
    detection: (
      <>
        <rect x="5" y="5" width="38" height="38" rx="7" />
        <path d="M15 15H33V33H15z" />
        <path d="M5 17V10Q5 5 10 5M38 5Q43 5 43 10V17M5 31V38Q5 43 10 43H17M31 43H38Q43 43 43 38V31" />
      </>
    ),
    models: (
      <>
        <path d="M24 5L41 15V33L24 43L7 33V15L24 5Z" />
        <path d="M24 5V24M7 15L24 24L41 15M24 24V43" />
      </>
    ),
    visual: (
      <>
        <path d="M4 24C10 14 17 10 24 10C31 10 38 14 44 24C38 34 31 38 24 38C17 38 10 34 4 24Z" />
        <circle cx="24" cy="24" r="7" />
      </>
    ),
    statistics: (
      <>
        <path d="M8 40V25H17V40M20 40V12H29V40M32 40V5H41V40" />
      </>
    ),
    confidence: (
      <>
        <circle cx="24" cy="24" r="18" />
        <path d="M16 24L22 30L33 18" />
      </>
    ),
    video: (
      <>
        <rect x="5" y="10" width="38" height="28" rx="5" />
        <path d="M20 18L31 24L20 30V18Z" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}

const objectives = [
  {
    number: "01",
    title: "Automatic Detection",
    description: "Identify common objects automatically in uploaded videos.",
    icon: "detection",
  },
  {
    number: "02",
    title: "Multiple AI Models",
    description: "Provide two YOLOv8 model versions for users to select.",
    icon: "models",
  },
  {
    number: "03",
    title: "Visual Recognition",
    description: "Display bounding boxes and labels around detected objects.",
    icon: "visual",
  },
  {
    number: "04",
    title: "Detection Statistics",
    description: "Generate object-category detection counts from processed frames.",
    icon: "statistics",
  },
  {
    number: "05",
    title: "Adjustable Confidence",
    description: "Allow users to control the confidence threshold.",
    icon: "confidence",
  },
  {
    number: "06",
    title: "Processed Video",
    description: "Allow users to preview and download the annotated video.",
    icon: "video",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070c17] text-white">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#070c17]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
              <span className="text-xl font-black">V</span>
            </div>

            <div>
              <h1 className="text-xl font-bold">
                Video<span className="text-blue-400">AI</span>
              </h1>
              <p className="text-[10px] tracking-[0.18em] text-slate-500">
                INTELLIGENT VIDEO ANALYTICS
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-5 text-sm">
            <Link href="/" className="text-slate-400 transition hover:text-white">
              Home
            </Link>
            <Link href="/about" className="font-semibold text-white">
              About Project
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.22),transparent_65%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="inline-flex items-center rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-widest text-blue-300">
            OUR UNIVERSITY PROJECT
          </div>

          <h2 className="mt-7 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
            About the
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Video Object Detection System
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
            An AI-powered system designed to automatically identify and
            detect common objects in video footage using computer vision
            and deep learning.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Try the Application →
            </Link>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
              PROJECT OVERVIEW
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Turning video into useful information
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              Video Object Detection is an artificial intelligence
              application that analyzes video footage and identifies
              objects appearing in individual frames.
            </p>

            <p className="mt-4 leading-8 text-slate-400">
              The system uses YOLOv8 deep learning models to recognize
              objects, draw bounding boxes around detected items, and
              display their class labels. It also generates a summary
              showing the number of detections for each object category.
            </p>

            <p className="mt-4 leading-8 text-slate-400">
              Users can upload their own MP4 videos, select between two
              model versions, adjust the confidence threshold, and view
              or download the processed video.
            </p>
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-blue-400/15 bg-[#101a2b] p-7 transition hover:border-blue-400/30 sm:p-10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-500/20" />

            <div className="relative">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/15 text-blue-400">
                <ObjectiveIcon type="detection" />
              </div>

              <h3 className="text-2xl font-bold">
                Intelligent Detection
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                From video upload to object recognition, the system
                combines computer vision, deep learning, and web
                technologies in one application.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.06] bg-[#0a1423] p-4 transition hover:border-blue-400/30">
                  <p className="text-2xl font-bold text-blue-400">V1</p>
                  <p className="mt-1 text-xs text-slate-400">YOLOv8 Nano</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#0a1423] p-4 transition hover:border-purple-400/30">
                  <p className="text-2xl font-bold text-purple-400">V2</p>
                  <p className="mt-1 text-xs text-slate-400">YOLOv8 Small</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Objectives */}
      <section className="border-y border-white/[0.06] bg-[#0b1321]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">

          <div className="mb-9">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
              WHAT WE AIM TO ACHIEVE
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Project Objectives
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {objectives.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-white/[0.07] bg-[#101a2b] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-xl hover:shadow-blue-950/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                    <ObjectiveIcon type={item.icon} />
                  </div>

                  <span className="text-2xl font-bold text-blue-400/40">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 font-bold">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-9">
          <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
            BUILT WITH MODERN TECHNOLOGY
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Technology Stack
          </h2>

          <p className="mt-3 text-sm text-slate-400">
            Technologies used to develop the detection system.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group rounded-2xl border border-white/[0.07] bg-[#101a2b] p-5 text-center transition duration-300 hover:-translate-y-2 hover:border-blue-400/30 hover:shadow-xl hover:shadow-blue-950/20"
            >
              <div
                className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${tech.bg} transition duration-300 group-hover:scale-110`}
              >
                <TechIcon
                  type={tech.icon}
                  className={`h-9 w-9 ${tech.color}`}
                />
              </div>

              <h3 className="mt-4 text-sm font-bold">{tech.name}</h3>

              <p className="mt-2 text-[11px] leading-5 text-slate-500">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Group Members */}
      <section className="border-y border-white/[0.06] bg-[#0b1321]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">

          <div className="mb-10 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
              THE PEOPLE BEHIND THE PROJECT
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Our Group Members
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Meet the team working together on the AI-Powered Video
              Object Detection System.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => (
              <div
                key={member.name}
                className="group rounded-2xl border border-white/[0.07] bg-[#101a2b] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-xl hover:shadow-blue-950/20"
              >
                <div className="flex items-center gap-4">

                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={64}
                      height={64}
                      className="h-14 w-14 shrink-0 rounded-2xl border border-blue-400/20 object-cover shadow-lg shadow-blue-950/20"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-lg font-bold text-blue-300">
                      {member.initials}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-6">
                      {member.name}
                    </p>

                    <p className="mt-1 text-xs text-blue-400">
                      {member.role}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <p className="text-[10px] font-semibold tracking-widest text-slate-500">
                    STUDENT ID
                  </p>

                  <p className="mt-2 text-sm font-medium text-slate-300">
                    {member.id}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8">
        <div className="rounded-3xl border border-blue-400/15 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.17),transparent_70%)] px-6 py-14">

          <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
            EXPLORE VIDEOAI
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            See AI-powered detection in action.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Upload a video, choose your model, and discover how
            computer vision can transform video analysis.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Open Detection Studio →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

          <div>
            <p className="font-bold">
              Video<span className="text-blue-400">AI</span>
            </p>

            <p className="mt-1 text-xs text-slate-500">
              AI-Powered Video Object Detection System
            </p>
          </div>

          <Link
            href="/"
            className="text-sm text-slate-400 transition hover:text-blue-400"
          >
            ← Back to Home
          </Link>

          <p className="text-xs text-slate-600">
            University Project · 2026
          </p>

        </div>
      </footer>

    </main>
  );
}
