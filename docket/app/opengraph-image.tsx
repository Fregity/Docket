import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "DueBird | Free Homework Planner for Students";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          background: "#2230f5",
          color: "#eef0ff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: "-1px",
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: "8px 22px 8px 22px",
              background: "#ffd83d",
              boxShadow: "5px 5px 0 #000",
              color: "#10135c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            D
          </div>
          DueBird
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 950 }}>
          <div
            style={{
              color: "#cdd2ff",
              fontSize: 22,
              letterSpacing: "5px",
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            Made for students
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 80,
              lineHeight: 1.04,
              letterSpacing: "-3px",
              fontWeight: 700,
            }}
          >
            <span>Your classes.</span>
            <span>Your assignments.</span>
            <span>All in one place.</span>
          </div>
          <div
            style={{
              marginTop: 30,
              fontSize: 28,
              color: "#cdd2ff",
            }}
          >
            A free homework planner built for students.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #4552e8",
            paddingTop: 22,
            fontSize: 22,
            color: "#cdd2ff",
          }}
        >
          <span>myduebird.com</span>
          <span>Stop asking the group chat.</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
