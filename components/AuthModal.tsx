"use client";

import { useState } from "react";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AuthModal({ open, onClose }: AuthModalProps) {
  const [step, setStep] = useState<"phone" | "password">("phone");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  /* ================= STEP 1 ================= */
  const submitPhone = async () => {
    if (!phone) {
      setError("Numéro requis");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await fetch("/api/auth/check-phone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Erreur");
        return;
      }

      setStep("password");
    } finally {
      setLoading(false);
    }
  };

  /* ================= STEP 2 ================= */
  const submitLogin = async () => {
    if (!password) {
      setError("Mot de passe requis");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Connexion échouée");
        return;
      }

      onClose();
      window.location.reload(); // ou router.refresh()
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow p-6 relative">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">Connexion</h2>

        {/* STEP 1 */}
        {step === "phone" && (
          <>
            <input
              type="text"
              placeholder="Numéro de téléphone"
              className="w-full border p-3 rounded mb-4"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <button
              onClick={submitPhone}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded"
            >
              Continuer
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === "password" && (
          <>
            <input
              type="password"
              placeholder="Mot de passe"
              className="w-full border p-3 rounded mb-4"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={submitLogin}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded"
            >
              Se connecter
            </button>
          </>
        )}

        {/* ERRORS */}
        {error && (
          <p className="text-red-500 text-sm mt-3">{error}</p>
        )}
      </div>
    </div>
  );
}
