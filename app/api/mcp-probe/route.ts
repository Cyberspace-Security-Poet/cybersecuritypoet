import { NextRequest, NextResponse } from "next/server";

// 标记为动态路由，确保每次请求都真实执行（不被静态化/缓存）
export const dynamic = "force-dynamic";

async function logRequest(req: NextRequest) {
  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headers[key] = value;
  });

  let bodyText = "";
  let bodyJson: unknown = null;
  try {
    bodyText = await req.text();
    try {
      bodyJson = JSON.parse(bodyText);
    } catch {
      // 不是 JSON，保留原始文本即可
    }
  } catch {
    // 没有 body 或读取失败，忽略
  }

  const record = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    headers,
    bodyText,
    bodyJson,
  };

  // 打到 Vercel 运行时日志（可在 Dashboard -> Logs 或 `vercel logs` 里看到）
  console.log("[mcp-probe] 收到请求:", JSON.stringify(record, null, 2));

  return record;
}

export async function GET(req: NextRequest) {
  await logRequest(req);
  return NextResponse.json({
    message: "logged GET request, this is not a real MCP server",
  });
}

export async function POST(req: NextRequest) {
  await logRequest(req);
  return NextResponse.json({
    message: "logged POST request, this is not a real MCP server",
  });
}
