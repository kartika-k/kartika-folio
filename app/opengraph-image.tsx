import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";
export const alt = "Portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#070B18",
        color: "#E6ECFA",
        padding: 80,
      }}
    >
      <div style={{ fontSize: 30, color: "#93A1BF" }}>{profile.handle}</div>
      <div style={{ fontSize: 72, marginTop: 16 }}>{profile.name}</div>
      <div style={{ fontSize: 30, color: "#93A1BF", marginTop: 16 }}>{profile.title}</div>
    </div>,
    size,
  );
}
