"use client";

import React, { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Critical global error:", error);
  }, [error]);

  return (
    <html lang="en" data-theme="light">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          backgroundColor: "#FAF8F5",
          color: "#121316",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "560px",
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0, 0, 0, 0.1)",
            borderRadius: "24px",
            padding: "32px",
            boxShadow: "0 12px 32px rgba(18, 19, 22, 0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
            <svg
              width="52"
              height="52"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              style={{ flexShrink: 0 }}
            >
              <rect x="2" y="2" width="28" height="28" rx="8" fill="#1A1816" />
              <rect x="7" y="10" width="18" height="10" rx="4" fill="#FAF8F5" />
              <rect x="9" y="12" width="14" height="6" rx="3" fill="#1A1816" />
              <rect x="11" y="13.5" width="3.5" height="3.5" rx="1" fill="#F97316" />
              <rect x="17.5" y="13.5" width="3.5" height="3.5" rx="1" fill="#F97316" />
            </svg>
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#DC2626",
                  fontWeight: 700,
                }}
              >
                APPLICATION RECOVERY
              </p>
              <h1
                style={{
                  margin: "4px 0 0",
                  fontSize: "24px",
                  lineHeight: 1.2,
                  fontWeight: 700,
                }}
              >
                Something unexpected happened.
              </h1>
            </div>
          </div>

          <p style={{ margin: "0 0 20px", fontSize: "15px", lineHeight: 1.6, color: "#475569" }}>
            The application encountered a critical error while updating the page. Try reloading below or return to the home screen.
          </p>

          {error.digest && (
            <p style={{ margin: "0 0 20px", fontSize: "12px", fontFamily: "monospace", color: "#526075" }}>
              Reference ID: {error.digest}
            </p>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "44px",
                padding: "10px 20px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: "#6D28D9",
                color: "#FFFFFF",
                fontWeight: 600,
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <button
              type="button"
              onClick={() => window.location.assign("/")}
              style={{
                minHeight: "44px",
                padding: "10px 20px",
                borderRadius: "12px",
                border: "1px solid rgba(0, 0, 0, 0.16)",
                backgroundColor: "#FAF8F5",
                color: "#121316",
                fontWeight: 600,
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              Back to home
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
