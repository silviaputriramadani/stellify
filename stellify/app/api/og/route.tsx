import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username") || "someone";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background:
            "radial-gradient(circle at 25% 15%, #293463 0%, #1a1f35 45%, #151a2c 100%)",
          color: "#f5f0eb",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 34, opacity: 0.7 }}>Stellify</div>
        <div style={{ fontSize: 74, lineHeight: 1.05, marginTop: 24 }}>
          Leave a message for {username}
        </div>
        <div style={{ marginTop: 20, fontSize: 28, opacity: 0.8 }}>
          Send something beautiful, anonymously.
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
