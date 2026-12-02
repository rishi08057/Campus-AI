"use client";

import { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanFailure?: (error: string) => void;
  onCameraError?: (message: string) => void;
  fps?: number;
  qrbox?: number;
  aspectRatio?: number;
  disableFlip?: boolean;
}

const qrcodeRegionId = "html5qr-code-full-region";

export function QRScanner({
  onScanSuccess,
  onScanFailure,
  onCameraError,
  fps = 10,
  qrbox = 250,
  aspectRatio = 1.0,
  disableFlip = false,
}: QRScannerProps) {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const [cameraIssue, setCameraIssue] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  const onScanSuccessRef = useRef(onScanSuccess);
  const onScanFailureRef = useRef(onScanFailure);
  const onCameraErrorRef = useRef(onCameraError);

  useEffect(() => {
    onScanSuccessRef.current = onScanSuccess;
    onScanFailureRef.current = onScanFailure;
    onCameraErrorRef.current = onCameraError;
  }, [onScanSuccess, onScanFailure, onCameraError]);

  useEffect(() => {
    let active = true;

    async function initScanner() {
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        const msg =
          "Camera scanning is unavailable in this browser context (requires HTTPS or camera hardware). Use manual simulation below.";
        if (active) {
          setCameraIssue(msg);
          onCameraErrorRef.current?.(msg);
        }
        return;
      }

      if (navigator.permissions?.query) {
        try {
          const perm = await navigator.permissions.query({
            name: "camera" as PermissionName,
          });
          if (!active) return;
          if (perm.state === "denied") {
            const deniedMsg =
              "Camera permission is blocked. Enable camera access in browser site settings, then click Retry Camera.";
            setCameraIssue(deniedMsg);
            onCameraErrorRef.current?.(deniedMsg);
            return;
          }
        } catch {
          // Some browsers do not support Permissions API for camera
        }
      }

      if (!active) return;

      const config = {
        fps,
        qrbox,
        aspectRatio,
        disableFlip,
      };

      scannerRef.current = new Html5QrcodeScanner(qrcodeRegionId, config, false);

      scannerRef.current.render(
        (decodedText) => {
          onScanSuccessRef.current(decodedText);
        },
        (errorMessage) => {
          if (
            typeof errorMessage === "string" &&
            /NotAllowedError|Permission denied|NotFoundError/i.test(errorMessage)
          ) {
            const msg =
              "Camera permission was denied or no camera was detected. Allow camera access or use the fallback test controls below.";
            setCameraIssue(msg);
            onCameraErrorRef.current?.(msg);
          }
          if (onScanFailureRef.current) onScanFailureRef.current(errorMessage);
        }
      );
    }

    initScanner();

    return () => {
      active = false;
      if (scannerRef.current) {
        scannerRef.current.clear().catch((error) => {
          console.error("Failed to clear html5QrcodeScanner", error);
        });
        scannerRef.current = null;
      }
    };
  }, [fps, qrbox, aspectRatio, disableFlip, retryTick]);

  const handleRetryCamera = () => {
    setCameraIssue(null);
    setRetryTick((prev) => prev + 1);
  };

  if (cameraIssue) {
    return (
      <div
        role="alert"
        className="w-full max-w-md mx-auto rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-center space-y-3"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          CAMERA ACCESS UNAVAILABLE
        </p>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          {cameraIssue}
        </p>
        <button
          type="button"
          onClick={handleRetryCamera}
          className="btn-secondary min-h-[44px] px-4 py-2 text-xs font-semibold cursor-pointer"
        >
          Retry Camera
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md overflow-hidden rounded-3xl bg-slate-100 ring-1 ring-slate-200">
      <div id={qrcodeRegionId} className="w-full" />
      <style jsx global>{`
        #html5qr-code-full-region,
        #html5qr-code-full-region video,
        #html5qr-code-full-region select,
        #html5qr-code-full-region input {
          max-width: 100% !important;
        }
        #html5qr-code-full-region {
          border: none !important;
          padding: 0 !important;
        }
        #html5qr-code-full-region video {
          height: auto !important;
          border-radius: 12px !important;
        }
        #html5qr-code-full-region img {
          display: none;
        }
        #html5qr-code-full-region__dashboard_section_csr button {
          background-color: #0f172a !important;
          color: white !important;
          min-height: 44px !important;
          padding: 10px 20px !important;
          border-radius: 12px !important;
          font-weight: 600 !important;
          border: none !important;
          margin: 10px 0 !important;
          cursor: pointer !important;
          max-width: 100% !important;
          transition: background-color 0.2s !important;
        }
        #html5qr-code-full-region__dashboard_section_csr button:hover {
          background-color: #1e293b !important;
        }
        #html5qr-code-full-region__scan_region {
          background: #f1f5f9 !important;
        }
        #html5qr-code-full-region__status_span {
          font-size: 14px !important;
          color: #64748b !important;
        }
      `}</style>
    </div>
  );
}
