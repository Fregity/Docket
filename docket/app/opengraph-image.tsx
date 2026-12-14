import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "DueBird — Keep track of what's due.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoResponse = await fetch(
    "https://myduebird.com/icons/icon-512.png"
  );

  if (!logoResponse.ok) {
    throw new Error("Unable to load DueBird logo");
  }

  const logo = `data:image/png;base64,${Buffer.from(await logoResponse.arrayBuffer()).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 64px 42px",
          backgroundColor: "#2230f5",
          color: "#eef0ff",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: "absolute",
            width: 440,
            height: 440,
            borderRadius: 220,
            border: "2px solid rgba(238,240,255,0.16)",
            right: -130,
            top: -170,
            display: "flex",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: 150,
            backgroundColor: "#3542ff",
            right: -80,
            bottom: -130,
            display: "flex",
          }}
        />

        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <img
              src={logo}
              width={66}
              height={66}
              style={{
                borderRadius: 16,
                border: "3px solid #eef0ff",
              }}
            />

            <span
              style={{
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: "-1.5px",
              }}
            >
              DueBird
            </span>
          </div>

          <div
            style={{
              display: "flex",
              backgroundColor: "#ffd83d",
              color: "#10135c",
              borderRadius: 999,
              padding: "12px 22px",
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "1px",
            }}
          >
            MADE FOR STUDENTS
          </div>
        </div>

        {/* Main headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 10,
            marginBottom: 8,
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 88,
              lineHeight: 0.98,
              letterSpacing: "-4px",
              fontWeight: 900,
            }}
          >
            Keep track
          </div>

          <div
            style={{
              display: "flex",
              marginLeft: 82,
              fontSize: 88,
              lineHeight: 0.98,
              letterSpacing: "-4px",
              fontWeight: 900,
            }}
          >
            of what's
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
              marginLeft: 28,
            }}
          >
            <span
              style={{
                display: "flex",
                fontSize: 116,
                lineHeight: 0.95,
                letterSpacing: "-5px",
                fontWeight: 900,
                color: "#ffd83d",
              }}
            >
              due.
            </span>

            <span
              style={{
                display: "flex",
                width: 420,
                fontSize: 23,
                lineHeight: 1.3,
                color: "#d9ddff",
              }}
            >
              One shared assignment list for your class. Add work once, and everyone sees what's due.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(238,240,255,0.28)",
            paddingTop: 18,
            zIndex: 1,
          }}
        >
          <span
            style={{
              fontSize: 21,
              fontWeight: 700,
              color: "#eef0ff",
            }}
          >
            No more digging through the group chat.
          </span>

          <span
            style={{
              display: "flex",
              backgroundColor: "#ffd83d",
              color: "#10135c",
              borderRadius: "6px 22px 6px 22px",
              padding: "13px 22px",
              fontSize: 20,
              fontWeight: 900,
            }}
          >
            myduebird.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
