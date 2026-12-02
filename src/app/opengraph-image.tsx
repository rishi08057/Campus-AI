import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";

export const alt = `${siteConfig.siteName} — Multi-agent campus workspace`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const AGENT_BADGES = [
  { label: "Event Agent", color: "#047857", bg: "#ECFDF5" },
  { label: "Academic Support", color: "#B45309", bg: "#FFFBEB" },
  { label: "Career & Placement", color: "#4F46E5", bg: "#EEF2FF" },
  { label: "Health & Wellness", color: "#BE185D", bg: "#FDF2F8" },
];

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
          backgroundColor: "#FAF8F5",
          color: "#1A1816",
          padding: "56px 64px",
          border: "12px solid #F3EFE8",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: "#1A1816",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 3,
                  backgroundColor: "#F97316",
                }}
              />
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 3,
                  backgroundColor: "#F97316",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#1A1816",
                }}
              >
                {siteConfig.siteName}
              </span>
              <span
                style={{
                  fontSize: 14,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#78716C",
                }}
              >
                LIVING PAPER EDITION
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid #E7E2D8",
              backgroundColor: "#FFFFFF",
              fontSize: 15,
              color: "#57534E",
            }}
          >
            4 Specialized Agents
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#1A1816",
            }}
          >
            Your autonomous campus workspace in one calm interface.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#57534E",
            }}
          >
            Verified QR passes, guided study triage, career interview loops, and private mindfulness sessions.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E7E2D8",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {AGENT_BADGES.map((badge) => (
              <div
                key={badge.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 999,
                  backgroundColor: badge.bg,
                  border: `1.5px solid ${badge.color}`,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#1A1816",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: badge.color,
                  }}
                />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
