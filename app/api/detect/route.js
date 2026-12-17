
import { Client, handle_file } from "@gradio/client";

export const runtime = "nodejs";
export const maxDuration = 300;

const SPACE_URL = "https://awais4212-videoai-backend.hf.space";

export async function POST(request) {
  try {
    const token = process.env.HF_TOKEN;

    if (!token) {
      return Response.json(
        { error: "HF_TOKEN is missing from Vercel environment variables." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const model = formData.get("model");
    const confidence = Number(formData.get("confidence"));

    if (!file || typeof file.arrayBuffer !== "function") {
      return Response.json({ error: "Please upload an MP4 video." }, { status: 400 });
    }

    if (!["v1", "v2"].includes(model)) {
      return Response.json({ error: "Invalid model selection." }, { status: 400 });
    }

    if (!Number.isFinite(confidence) || confidence < 0.1 || confidence > 0.9) {
      return Response.json({ error: "Invalid confidence value." }, { status: 400 });
    }

    const blob = new Blob([await file.arrayBuffer()], {
      type: file.type || "video/mp4",
    });

    const client = await Client.connect(SPACE_URL, { token });

    const response = await client.predict("/detect_video", [
      handle_file(blob),
      model,
      confidence,
    ]);

    const [videoResult, reportText] = response.data;

    return Response.json({
      videoResult,
      reportText,
    });
  } catch (error) {
    console.error("VideoAI API error:", error);

    return Response.json(
      { error: error.message || "Video processing failed." },
      { status: 500 }
    );
  }
}
