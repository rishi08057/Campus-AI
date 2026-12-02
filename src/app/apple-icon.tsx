import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF8F5",
          borderRadius: 36,
        }}
      >
        <div
          style={{
            width: 132,
            height: 112,
            borderRadius: 28,
            backgroundColor: "#1A1816",
            border: "4px solid #E7E2D8",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 96,
              height: 48,
              borderRadius: 16,
              backgroundColor: "#292524",
              border: "3px solid #FAF8F5",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 18px",
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                backgroundColor: "#F97316",
              }}
            />
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                backgroundColor: "#F97316",
              }}
            />
          </div>
          <div
            style={{
              marginTop: 12,
              width: 44,
              height: 6,
              borderRadius: 999,
              backgroundColor: "#F97316",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
