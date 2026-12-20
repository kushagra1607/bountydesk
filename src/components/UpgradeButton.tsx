"use client";

import { useState } from "react";
import { captureEvent } from "@/components/PostHogProvider";

export default function UpgradeButton({
  priceId,
  clientToken,
  environment,
  email,
  userId,
  successUrl,
}: {
  priceId: string;
  clientToken: string;
  environment: "sandbox" | "production";
  email: string;
  userId: string;
  successUrl: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upgrade() {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      captureEvent("upgrade_checkout_opened", { email, priceId });
      const { initializePaddle } = await import("@paddle/paddle-js");
      const paddle = await initializePaddle({ token: clientToken, environment });
      if (!paddle) {
        setError("Checkout could not initialize. Please try again.");
        return;
      }
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customer: email ? { email } : undefined,
        customData: { user_id: userId },
        settings: { displayMode: "overlay", theme: "dark", successUrl },
      });
    } catch {
      setError("Could not open checkout. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        className="btn-primary w-full disabled:opacity-60"
        onClick={upgrade}
        disabled={loading}
      >
        {loading ? "Opening checkout…" : "Upgrade to Pro"}
      </button>
      {error && <p className="text-center text-xs text-red-400">{error}</p>}
    </div>
  );
}
