"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Client, handle_file } from "@gradio/client";

const API_URL = "https://awais4212-videoai-backend.hf.space";
const MAX_FILE_SIZE = 200 * 1024 * 1024;

const workflow = [
  {
    number: "01",
    title: "Upload",
    description: "Choose your video",
    detail: "Upload an MP4 video to begin object detection.",
  },
  {
    number: "02",
    title: "Analyze",
    description: "AI processes frames",
    detail: "YOLOv8 analyzes video frames and identifies objects.",
  },
  {
    number: "03",
    title: "Results",
    description: "Explore detections",
    detail: "View bounding boxes, detection counts and your processed video.",
  },
];

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-500/15 text-xl font-black text-blue-300">
        V
      </div>

      <div>
        <p className="text-xl font-bold tracking-tight">
          Video<span className="text-blue-400">AI</span>
        </p>
        <p className="text-[9px] tracking-[0.2em] text-slate-500">
          INTELLIGENT VIDEO ANALYTICS
        </p>
      </div>
    </Link>
  );
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M12 16V4m0 0L7 9m5-5 5 5M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VisionEngine({ activeStep, setActiveStep, loading, result }) {
  const status = loading
    ? "ANALYZING VIDEO"
    : result
      ? "ANALYSIS COMPLETE"
      : "ENGINE READY";

  return (
    <div className="group relative mx-auto w-full max-w-[570px] rounded-[28px] border border-blue-300/15 bg-[#0e1929] p-5 shadow-2xl shadow-blue-950/30 transition duration-500 hover:border-cyan-300/30 sm:p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl transition duration-700 group-hover:bg-cyan-400/15" />

      <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-violet-500/[0.07] blur-3xl" />

      {/* Engine heading */}
      <div className="relative flex items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <h2 className="text-base font-bold tracking-tight">
              AI Vision Engine
            </h2>
          </div>

          <p className="mt-1 text-[9px] tracking-[0.18em] text-slate-500">
            OBJECT RECOGNITION PREVIEW
          </p>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[9px] font-bold tracking-wider ${
            loading
              ? "border-blue-400/30 bg-blue-400/10 text-blue-300"
              : result
                ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                : "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
          }`}
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          {status}
        </div>
      </div>

      {/* AI visual display */}
      <div className="relative mt-5 flex aspect-[1.12/1] items-center justify-center overflow-hidden rounded-2xl border border-blue-200/10 bg-[#071321]">
        <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(96,165,250,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,.08)_1px,transparent_1px)] [background-size:30px_30px]" />

        {/* Scanning animation */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent ${
            loading
              ? "animate-[visionScan_2s_linear_infinite]"
              : "animate-[visionScan_5s_ease-in-out_infinite]"
          }`}
        />

        {/* Corner brackets */}
        <div className="absolute left-4 top-4 h-5 w-5 border-l border-t border-blue-400/40" />
        <div className="absolute right-4 top-4 h-5 w-5 border-r border-t border-blue-400/40" />
        <div className="absolute bottom-4 left-4 h-5 w-5 border-b border-l border-blue-400/40" />
        <div className="absolute bottom-4 right-4 h-5 w-5 border-b border-r border-blue-400/40" />

        {/* Detection tag */}
        <div className="absolute left-[9%] top-[16%] animate-[floatTag_4s_ease-in-out_infinite] rounded-md border border-cyan-400/60 bg-cyan-400/10 px-3 py-2 shadow-lg shadow-cyan-950/30">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            <span className="text-[9px] font-bold text-cyan-300">
              OBJECT DETECTED
            </span>
          </div>
        </div>

        {/* AI core */}
        <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
          <div className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-blue-300/20" />

          <div className="absolute inset-3 animate-[spin_14s_linear_infinite_reverse] rounded-full border border-blue-400/20" />

          <div className="absolute inset-7 rounded-full border border-cyan-300/20 bg-blue-500/[0.06] shadow-[0_0_60px_rgba(37,99,235,0.16)]" />

          <div className="absolute inset-10 animate-pulse rounded-full border border-blue-300/30 bg-blue-500/[0.12]" />

          <div className="absolute h-20 w-20 rounded-full bg-blue-500/20 blur-2xl" />

          <span className="relative text-4xl font-black tracking-tight text-blue-200 drop-shadow-[0_0_20px_rgba(96,165,250,0.8)] sm:text-5xl">
            AI
          </span>
        </div>

        {/* YOLO detection label */}
        <div className="absolute bottom-[15%] right-[8%] animate-[floatTag_5s_ease-in-out_infinite] rounded-lg border border-blue-400/50 bg-[#102039]/95 px-3 py-2 shadow-xl">
          <p className="text-[10px] font-bold text-blue-300">YOLOv8</p>
          <p className="mt-1 text-[9px] text-slate-400">
            {loading ? "Processing frames..." : "Detection active"}
          </p>
        </div>

        {/* Display footer */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[8px] tracking-[0.17em] text-slate-500 sm:left-5 sm:translate-x-0">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
          COMPUTER VISION / DEEP LEARNING
        </div>

        <div className="absolute right-5 top-5 text-[8px] tracking-widest text-slate-600">
          VISION / 01
        </div>
      </div>

      {/* Interactive workflow */}
      <div className="relative mt-4 grid grid-cols-3 gap-2">
        {workflow.map((step, index) => {
          const selected = activeStep === index;

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveStep(index)}
              className={`rounded-xl border px-2 py-4 text-center transition duration-300 hover:-translate-y-1 ${
                selected
                  ? "border-blue-400/50 bg-blue-500/[0.13] shadow-lg shadow-blue-950/20"
                  : "border-white/[0.07] bg-[#091321] hover:border-blue-400/30"
              }`}
            >
              <p
                className={`text-sm font-bold ${
                  selected ? "text-cyan-300" : "text-blue-400"
                }`}
              >
                {step.number}
              </p>

              <p className="mt-1 text-[10px] font-semibold text-slate-200">
                {step.title}
              </p>

              <p className="mt-1 hidden text-[8px] text-slate-500 sm:block">
                {step.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Workflow information */}
      <div className="relative mt-3 flex min-h-[48px] items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-xs font-bold text-blue-300">
          {workflow[activeStep].number}
        </div>

        <div>
          <p className="text-[10px] font-bold text-slate-200">
            {workflow[activeStep].title}
          </p>

          <p className="mt-1 text-[9px] text-slate-500">
            {loading && activeStep === 1
              ? "Your video is currently being processed by the AI model."
              : result && activeStep === 2
                ? "Your processed video and detection statistics are ready."
                : workflow[activeStep].detail}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, detail }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#101a2b] p-5">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-3 text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 text-[10px] text-blue-300">{detail}</p>
    </div>
  );
}

export default function Home() {
  const fileInput = useRef(null);

  const [file, setFile] = useState(null);
  const [model, setModel] = useState("v1");
  const [confidence, setConfidence] = useState(25);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Handle video selection
  function selectFile(selectedFile) {
    if (!selectedFile) return;

    setError("");
    setResult(null);
    setActiveStep(0);

    if (!selectedFile.name.toLowerCase().endsWith(".mp4")) {
      setFile(null);
      setError("Please select an MP4 video file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setFile(null);
      setError("The maximum supported video size is 200 MB.");
      return;
    }

    setFile(selectedFile);
  }

  // Send video to FastAPI backend

  async function handleDetection(event) {
    event.preventDefault();
    setError("");

    if (!file) {
      setError("Please upload a video first.");
      return;
    }

    setLoading(true);
    setResult(null);
    setActiveStep(1);

    try {
      // Connect to the Hugging Face Gradio Space
      const client = await Client.connect(API_URL);

      // Upload video and call the Gradio detection function
      const response = await client.predict("/detect_video", [
        handle_file(file),
        model,
        confidence / 100,
      ]);

      const [videoResult, reportText] = response.data;

      // Handle Gradio video output
      const videoUrl =
        typeof videoResult === "string"
          ? videoResult
          : videoResult?.url || videoResult?.video?.url;

      if (!videoUrl) {
        throw new Error("The AI backend did not return a processed video.");
      }

      // Read detection statistics
      const report = String(reportText || "");

      const frames =
        Number(report.match(/Frames processed:\s*(\d+)/i)?.[1]) || 0;

      const detections =
        Number(report.match(/Total detections:\s*(\d+)/i)?.[1]) || 0;

      const modelName =
        report.match(/Model:\s*(.+)/i)?.[1] || model.toUpperCase();

      const objectSummary = {};

      report.split("\n").forEach((line) => {
        const match = line.match(/^\s*-\s*(.+):\s*(\d+)/);
        if (match) {
          objectSummary[match[1].trim()] = Number(match[2]);
        }
      });

      setResult({
        success: true,
        videoUrl,
        downloadUrl: videoUrl,
        frames_processed: frames,
        total_detections: detections,
        model_used: modelName,
        processing_time_seconds: 0,
        object_summary: objectSummary,
      });

      setActiveStep(2);
    } catch (err) {
      console.error("VideoAI detection error:", err);

      setError(
        err.message || "Unable to connect to the Hugging Face AI backend.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Reset the detection studio
  function resetAll() {
    setFile(null);
    setResult(null);
    setError("");
    setLoading(false);
    setActiveStep(0);

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#070c17] text-white">
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#070c17]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Brand />

          <div className="flex items-center gap-5 text-sm">
            <Link href="/" className="font-semibold text-blue-300">
              Home
            </Link>

            <Link
              href="/about"
              className="text-slate-400 transition hover:text-white"
            >
              About Project
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(37,99,235,0.19),transparent_45%),radial-gradient(ellipse_at_85%_35%,rgba(8,145,178,0.10),transparent_40%)]" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(96,165,250,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,.12)_1px,transparent_1px)] [background-size:56px_56px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Hero text */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              AI-POWERED COMPUTER VISION
            </div>

            <h1 className="mt-7 text-4xl font-bold leading-[1.13] tracking-tight sm:text-5xl lg:text-6xl">
              See beyond
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                every frame.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
              Transform ordinary videos into intelligent insights. Upload your
              footage and let advanced YOLOv8 models identify objects, visualize
              detections and generate results.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#detection-studio"
                className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold shadow-lg shadow-blue-950/40 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Start Detecting →
              </a>

              <Link
                href="/about"
                className="rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-300 transition hover:border-blue-400/30 hover:bg-blue-500/10"
              >
                Explore Project
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.08] pt-7">
              <div>
                <p className="text-xl font-bold">YOLOv8</p>
                <p className="mt-1 text-[10px] text-slate-500">AI Detection</p>
              </div>

              <div>
                <p className="text-xl font-bold">2 Models</p>
                <p className="mt-1 text-[10px] text-slate-500">Nano & Small</p>
              </div>

              <div>
                <p className="text-xl font-bold">MP4</p>
                <p className="mt-1 text-[10px] text-slate-500">Video Upload</p>
              </div>
            </div>
          </div>

          {/* AI VISION ENGINE CARD */}
          <VisionEngine
            activeStep={activeStep}
            setActiveStep={setActiveStep}
            loading={loading}
            result={result}
          />
        </div>
      </section>

      {/* DETECTION STUDIO */}
      <section
        id="detection-studio"
        className="border-y border-white/[0.06] bg-[#0b1321]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-10">
            <p className="text-[11px] font-bold tracking-[0.22em] text-cyan-400">
              YOUR AI WORKSPACE
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Detection Studio
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Upload your video, configure the AI model and start analyzing your
              footage.
            </p>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            {/* UPLOAD AND SETTINGS */}
            <form
              onSubmit={handleDetection}
              className="rounded-3xl border border-white/[0.08] bg-[#101a2b] p-5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold">Video Input</h3>

                <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[9px] font-bold text-blue-300">
                  MP4 SUPPORTED
                </span>
              </div>

              <input
                ref={fileInput}
                type="file"
                accept="video/mp4,.mp4"
                className="hidden"
                onChange={(e) => selectFile(e.target.files?.[0])}
              />

              {/* Drag and drop upload */}
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  selectFile(e.dataTransfer.files?.[0]);
                }}
                className={`mt-6 flex min-h-52 w-full flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-8 text-center transition ${
                  dragging
                    ? "border-cyan-300 bg-cyan-400/10"
                    : file
                      ? "border-emerald-400/40 bg-emerald-400/[0.04]"
                      : "border-blue-300/20 bg-[#091321] hover:border-blue-400/50 hover:bg-blue-500/[0.05]"
                }`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                    file
                      ? "bg-emerald-400/10 text-emerald-300"
                      : "bg-blue-500/10 text-blue-300"
                  }`}
                >
                  <UploadIcon />
                </div>

                <p className="mt-5 text-sm font-bold">
                  {file ? file.name : "Drop your video here"}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  {file
                    ? `${(file.size / (1024 * 1024)).toFixed(2)} MB · MP4`
                    : "or click to browse your device"}
                </p>

                <span className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold text-slate-300">
                  {file ? "CHANGE VIDEO" : "BROWSE VIDEO"}
                </span>
              </button>

              {/* MODEL SELECTION */}
              <div className="mt-8">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-bold">Select AI Model</h3>

                  <span className="text-[9px] tracking-widest text-slate-500">
                    MODEL CONFIGURATION
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setModel("v1")}
                    className={`rounded-2xl border p-4 text-left transition ${
                      model === "v1"
                        ? "border-blue-400/50 bg-blue-500/[0.10]"
                        : "border-white/[0.07] bg-[#091321] hover:border-blue-400/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-300">
                        MODEL V1
                      </span>

                      <span
                        className={`h-3 w-3 rounded-full border ${
                          model === "v1"
                            ? "border-blue-300 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,.8)]"
                            : "border-slate-600"
                        }`}
                      />
                    </div>

                    <p className="mt-4 text-lg font-bold">YOLOv8 Nano</p>

                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Lightweight model with faster inference.
                    </p>

                    <span className="mt-4 inline-block rounded-md bg-blue-500/10 px-2 py-1 text-[9px] text-blue-300">
                      SPEED FOCUSED
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModel("v2")}
                    className={`rounded-2xl border p-4 text-left transition ${
                      model === "v2"
                        ? "border-violet-400/50 bg-violet-500/[0.10]"
                        : "border-white/[0.07] bg-[#091321] hover:border-violet-400/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-violet-300">
                        MODEL V2
                      </span>

                      <span
                        className={`h-3 w-3 rounded-full border ${
                          model === "v2"
                            ? "border-violet-300 bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,.8)]"
                            : "border-slate-600"
                        }`}
                      />
                    </div>

                    <p className="mt-4 text-lg font-bold">YOLOv8 Small</p>

                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Larger model for a different accuracy-speed balance.
                    </p>

                    <span className="mt-4 inline-block rounded-md bg-violet-500/10 px-2 py-1 text-[9px] text-violet-300">
                      MODEL COMPARISON
                    </span>
                  </button>
                </div>
              </div>

              {/* CONFIDENCE SLIDER */}
              <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#091321] p-5">
                <div className="flex items-center justify-between">
                  <label htmlFor="confidence" className="text-sm font-bold">
                    Confidence Threshold
                  </label>

                  <span className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-sm font-bold text-blue-300">
                    {confidence}%
                  </span>
                </div>

                <input
                  id="confidence"
                  type="range"
                  min="10"
                  max="90"
                  step="5"
                  value={confidence}
                  onChange={(e) => setConfidence(Number(e.target.value))}
                  className="mt-5 w-full cursor-pointer accent-blue-500"
                />

                <div className="mt-2 flex justify-between text-[10px] text-slate-500">
                  <span>10% · More detections</span>
                  <span>90% · Stricter filter</span>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm leading-6 text-red-300">
                  {error}
                </div>
              )}

              {/* START DETECTION */}
              <button
                type="submit"
                disabled={loading || !file}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4 text-sm font-bold shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Processing Video...
                  </>
                ) : (
                  <>
                    Start AI Detection
                    <span>→</span>
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-[10px] text-slate-500">
                Your video is processed by the connected Python AI backend.
              </p>
            </form>

            {/* RESULTS PANEL */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#101a2b] p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">Detection Results</h3>

                <span
                  className={`rounded-full border px-3 py-1.5 text-[9px] font-bold ${
                    result
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                      : loading
                        ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
                        : "border-white/10 bg-white/[0.04] text-slate-500"
                  }`}
                >
                  {result
                    ? "COMPLETED"
                    : loading
                      ? "PROCESSING"
                      : "AWAITING VIDEO"}
                </span>
              </div>

              {/* Empty / processing state */}
              {!result && (
                <div className="mt-6 flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#091321] px-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-2xl text-blue-300">
                    {loading ? (
                      <span className="h-7 w-7 animate-spin rounded-full border-2 border-blue-300/30 border-t-blue-300" />
                    ) : (
                      "⌁"
                    )}
                  </div>

                  <h4 className="mt-6 font-bold">
                    {loading
                      ? "Analyzing your video"
                      : "Your results will appear here"}
                  </h4>

                  <p className="mt-3 max-w-xs text-xs leading-6 text-slate-500">
                    {loading
                      ? "The AI model is processing video frames. Please wait until the analysis is complete."
                      : "Upload a video and start detection to see your annotated video and object statistics."}
                  </p>

                  {loading && (
                    <div className="mt-7 h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
                    </div>
                  )}

                  <p className="mt-7 text-[9px] tracking-widest text-slate-600">
                    YOLOv8 · COMPUTER VISION
                  </p>
                </div>
              )}

              {/* Completed results */}
              {result && (
                <div className="mt-6">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                    <video
                      key={result.videoUrl}
                      src={result.videoUrl}
                      controls
                      playsInline
                      className="max-h-[360px] w-full"
                    />
                  </div>

                  {/* Statistics */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <StatCard
                      label="Total Detections"
                      value={result.total_detections ?? 0}
                      detail="Across processed frames"
                    />

                    <StatCard
                      label="Frames Processed"
                      value={result.frames_processed ?? 0}
                      detail="Video frames analyzed"
                    />

                    <StatCard
                      label="Processing Time"
                      value={`${Number(
                        result.processing_time_seconds ?? 0,
                      ).toFixed(2)}s`}
                      detail="Total execution time"
                    />

                    <StatCard
                      label="AI Model"
                      value={result.model_used || model.toUpperCase()}
                      detail="Selected model"
                    />
                  </div>

                  {/* Object summary */}
                  <div className="mt-5 rounded-2xl border border-white/[0.07] bg-[#091321] p-5">
                    <h4 className="text-sm font-bold">Object Summary</h4>

                    <p className="mt-1 text-[10px] text-slate-500">
                      Detection counts by object category across frames
                    </p>

                    {result.object_summary &&
                    Object.keys(result.object_summary).length > 0 ? (
                      <div className="mt-4 space-y-3">
                        {Object.entries(result.object_summary)
                          .sort((a, b) => b[1] - a[1])
                          .map(([name, count]) => {
                            const max = Math.max(
                              ...Object.values(result.object_summary).map(
                                Number,
                              ),
                              1,
                            );

                            return (
                              <div key={name}>
                                <div className="mb-1.5 flex justify-between text-xs">
                                  <span className="capitalize text-slate-300">
                                    {name}
                                  </span>

                                  <span className="font-bold text-blue-300">
                                    {count}
                                  </span>
                                </div>

                                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-300"
                                    style={{
                                      width: `${Math.max(
                                        (Number(count) / max) * 100,
                                        2,
                                      )}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    ) : (
                      <p className="mt-4 text-xs text-slate-500">
                        No objects were detected in the processed video.
                      </p>
                    )}
                  </div>

                  {/* Download and reset */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <a
                      href={result.downloadUrl}
                      className="rounded-xl bg-blue-600 px-5 py-3.5 text-center text-xs font-bold transition hover:bg-blue-500"
                    >
                      Download Processed Video ↓
                    </a>

                    <button
                      type="button"
                      onClick={resetAll}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-xs font-bold text-slate-300 transition hover:border-blue-400/30 hover:bg-blue-500/10"
                    >
                      New Detection ↻
                    </button>
                  </div>

                  <p className="mt-4 text-[10px] leading-5 text-slate-500">
                    Detection counts represent detections across video frames.
                    They do not necessarily represent unique physical objects.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-bold tracking-[0.22em] text-cyan-400">
            SIMPLE WORKFLOW
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            How VideoAI works
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            [
              "01",
              "Upload Video",
              "Select an MP4 video from your device and configure your detection settings.",
            ],
            [
              "02",
              "AI Analysis",
              "The selected YOLOv8 model processes the video frames and identifies objects.",
            ],
            [
              "03",
              "View Results",
              "Explore the annotated video, object statistics and download your output.",
            ],
          ].map(([number, title, description]) => (
            <div
              key={number}
              className="group rounded-2xl border border-white/[0.07] bg-[#101a2b] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"
            >
              <p className="text-3xl font-bold text-blue-400/70">{number}</p>

              <h3 className="mt-6 font-bold">{title}</h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] bg-[#080e19] px-5 py-9">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div>
            <Brand />

            <p className="mt-3 text-xs text-slate-500">
              AI-Powered Video Object Detection System
            </p>
          </div>

          <div className="flex gap-5 text-xs text-slate-400">
            <Link href="/" className="transition hover:text-blue-300">
              Home
            </Link>

            <Link href="/about" className="transition hover:text-blue-300">
              About Project
            </Link>
          </div>

          <p className="text-[10px] text-slate-600">
            University Project · 2026
          </p>
        </div>
      </footer>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes visionScan {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translateY(500%);
            opacity: 0;
          }
        }

        @keyframes floatTag {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </main>
  );
}
