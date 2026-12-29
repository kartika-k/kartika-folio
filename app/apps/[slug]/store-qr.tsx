"use client";

import { useEffect, useRef, useState } from "react";
import { QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export function StoreQr({ url }: { url: string }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div className="store-qr" ref={wrapper}>
      <button ref={trigger} type="button" className="store-qr-button" aria-label="Show Google Play QR code" aria-expanded={open} onClick={() => setOpen(!open)}>
        <QrCode size={17} />
      </button>
      {open && <div className="store-qr-popover">
        <QRCodeSVG value={url} size={144} marginSize={4} />
        <span>Scan to install on your phone</span>
      </div>}
    </div>
  );
}
