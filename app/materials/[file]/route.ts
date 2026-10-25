import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { materials } from "@/lib/content";

const files = new Map(
  materials.map((item) => [item.file, path.join(process.cwd(), "docs", item.file)]),
);

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;
  const filePath = files.get(file);
  if (!filePath) {
    return new NextResponse("Not found", { status: 404 });
  }

  const ext = file.split(".").pop()?.toLowerCase();
  const contentType =
    ext === "pdf"
      ? "application/pdf"
      : ext === "txt"
        ? "text/plain; charset=utf-8"
        : ext === "docx"
          ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          : "application/octet-stream";
  const bytes = await readFile(filePath);
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `inline; filename="${file}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
