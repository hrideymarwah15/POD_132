"use client";
import { useState } from "react";

interface RazorpayCheckoutProps {
  amount: number;
  description?: string;
  onSuccess?: () => void;
}

export default function RazorpayCheckout({
  amount,
  description = "SafeLink ride payment",
  onSuccess,
}: RazorpayCheckoutProps) {
  type Tab = "upi" | "card" | "wallet";
  const [tab, setTab] = useState<Tab>("upi");
  const [state, setState] = useState<"idle" | "processing" | "success">("idle");
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({ num: "", exp: "", cvv: "", name: "" });

  const handlePay = () => {
    setState("processing");
    setTimeout(() => {
      setState("success");
      onSuccess?.();
    }, 2000);
  };

  if (state === "success") {
    return (
      <div style={{
        background: "#0D0F17",
        border: "1px solid rgba(52,211,153,0.25)",
        borderRadius: 20,
        padding: 28,
        textAlign: "center",
        boxShadow: "0 0 40px rgba(52,211,153,0.12)",
      }}>
        <div style={{
          width: 56, height: 56,
          borderRadius: "50%",
          background: "rgba(52,211,153,0.15)",
          border: "2px solid #34D399",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 16px",
          fontSize: 24,
        }}>✓</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#F0F2FF", marginBottom: 6 }}>Payment successful</div>
        <div style={{ fontSize: 13, color: "#6B7280" }}>₹{amount} paid · SafeLink ride</div>
        <div style={{ fontSize: 12, color: "#34D399", marginTop: 12 }}>Redirecting to tracking…</div>
      </div>
    );
  }

  return (
    <div style={{
      background: "#0D0F17",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: "0 16px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
      fontFamily: "var(--font-geist, ui-sans-serif)",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1A1D2E, #0D0F17)",
        padding: "20px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>SafeLink · Ride Payment</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: "#F0F2FF", marginTop: 2 }}>₹{amount}</div>
          <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{description}</div>
        </div>
        {/* Razorpay logo text */}
        <div style={{ textAlign: "right" }}>
          <div style={{
            fontSize: 13, fontWeight: 800,
            background: "linear-gradient(120deg, #2D9EE0, #528FF0)",
            WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          }}>razorpay</div>
          <div style={{ fontSize: 9, color: "#6B7280", marginTop: 2 }}>Secured payments</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {(["upi", "card", "wallet"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: "12px 0",
            fontSize: 12, fontWeight: 600,
            color: tab === t ? "#22D3EE" : "#6B7280",
            background: "transparent", border: "none", cursor: "pointer",
            borderBottom: tab === t ? "2px solid #22D3EE" : "2px solid transparent",
            textTransform: "uppercase", letterSpacing: "0.06em",
            transition: "color 0.15s",
          }}>
            {t === "upi" ? "UPI" : t === "card" ? "Card" : "Wallet"}
          </button>
        ))}
      </div>

      {/* Body */}
      <div style={{ padding: "20px 24px 24px" }}>
        {tab === "upi" && (
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#C4CADD", display: "block", marginBottom: 8 }}>UPI ID</label>
            <input
              value={upi}
              onChange={(e) => setUpi(e.target.value)}
              placeholder="name@upi"
              style={{
                width: "100%", padding: "12px 14px",
                background: "#131520", border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: 12, color: "#F0F2FF", fontSize: 14,
                outline: "none", fontFamily: "inherit",
              }}
            />
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["@okaxis", "@paytm", "@ybl", "@ibl"].map((s) => (
                <button key={s} onClick={() => setUpi(u => u.split("@")[0] + s)}
                  style={{
                    padding: "4px 10px", borderRadius: 20,
                    background: "rgba(34,211,238,0.08)",
                    border: "1px solid rgba(34,211,238,0.18)",
                    color: "#22D3EE", fontSize: 11, cursor: "pointer", fontFamily: "inherit",
                  }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "card" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#C4CADD", display: "block", marginBottom: 6 }}>Card number</label>
              <input
                value={card.num}
                onChange={(e) => setCard((c) => ({ ...c, num: e.target.value.replace(/\D/g, "").slice(0, 16) }))}
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
                style={{
                  width: "100%", padding: "12px 14px",
                  background: "#131520", border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: 12, color: "#F0F2FF", fontSize: 14,
                  outline: "none", fontFamily: "inherit",
                }}
              />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#C4CADD", display: "block", marginBottom: 6 }}>Expiry</label>
                <input value={card.exp} onChange={(e) => setCard((c) => ({ ...c, exp: e.target.value }))}
                  placeholder="MM / YY"
                  style={{ width: "100%", padding: "12px 14px", background: "#131520", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 12, color: "#F0F2FF", fontSize: 14, outline: "none", fontFamily: "inherit" }} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#C4CADD", display: "block", marginBottom: 6 }}>CVV</label>
                <input value={card.cvv} onChange={(e) => setCard((c) => ({ ...c, cvv: e.target.value.slice(0, 4) }))}
                  placeholder="•••"
                  type="password"
                  style={{ width: "100%", padding: "12px 14px", background: "#131520", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 12, color: "#F0F2FF", fontSize: 14, outline: "none", fontFamily: "inherit" }} />
              </div>
            </div>
          </div>
        )}

        {tab === "wallet" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { name: "Paytm",      color: "#00BAF2" },
              { name: "PhonePe",    color: "#7B3FE4" },
              { name: "Amazon Pay", color: "#FF9900" },
              { name: "Mobikwik",   color: "#003FD9" },
            ].map((w) => (
              <button key={w.name} style={{
                padding: "14px 10px", borderRadius: 12,
                background: "#131520", border: "1px solid rgba(255,255,255,0.08)",
                color: w.color, fontSize: 13, fontWeight: 700,
                cursor: "pointer", fontFamily: "inherit",
                transition: "border-color 0.15s",
              }}>
                {w.name}
              </button>
            ))}
          </div>
        )}

        {/* Pay button */}
        <button
          onClick={handlePay}
          disabled={state === "processing"}
          style={{
            marginTop: 20, width: "100%",
            padding: "14px", borderRadius: 14,
            background: state === "processing"
              ? "rgba(34,211,238,0.3)"
              : "linear-gradient(135deg, #22D3EE, #0891B2)",
            color: "#000", fontWeight: 700, fontSize: 15,
            border: "none", cursor: state === "processing" ? "default" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            fontFamily: "inherit",
            transition: "opacity 0.2s",
          }}
        >
          {state === "processing" ? (
            <>
              <span style={{
                width: 16, height: 16, border: "2px solid rgba(0,0,0,0.3)", borderTopColor: "#000",
                borderRadius: "50%", display: "inline-block",
                animation: "sl-spin 1s linear infinite",
              }} />
              Processing…
            </>
          ) : (
            <>Pay ₹{amount}</>
          )}
        </button>

        <div style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <span style={{ fontSize: 10, color: "#6B7280" }}>🔒 256-bit SSL · Secured by</span>
          <span style={{
            fontSize: 10, fontWeight: 800,
            background: "linear-gradient(120deg, #2D9EE0, #528FF0)",
            WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
          }}>Razorpay</span>
        </div>
      </div>
    </div>
  );
}
