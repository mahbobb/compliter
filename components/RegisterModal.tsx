"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function RegisterModal({ open, onClose }: Props) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [avatar, setAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState(
    "https://abraje.uno/storage/default.jpg"
  );

  const [message, setMessage] = useState<string | null>(null);
  const [type, setType] = useState<"error" | "success">("error");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  /* ================= AVATAR PREVIEW ================= */
  const onAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatar(file);
    setPreview(URL.createObjectURL(file));
  };

  /* ================= MESSAGE ================= */
  const showMessage = (
    msg: string,
    msgType: "error" | "success" = "error"
  ) => {
    setMessage(msg);
    setType(msgType);
  };

  /* ================= SUBMIT ================= */
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!name || !phone || !password) {
      showMessage("Tous les champs sont obligatoires");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone_number", phone);
      formData.append("password", password);
      if (avatar) formData.append("avatar", avatar);

      const res = await fetch("/api/auth/register", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        showMessage(data.message || "Erreur lors de l’inscription");
        return;
      }

      // ✅ SUCCESS
      showMessage("Compte créé. Code OTP envoyé 📱", "success");

      // Sauvegarde pour page OTP
      localStorage.setItem("verify_user_id", String(data.userId));

      setTimeout(() => {
        onClose();
        router.push("/verify-otp");
      }, 1200);

    } catch {
      showMessage("Erreur réseau ou serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6 relative">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <X />
        </button>

        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Créer un compte
        </h2>

        {/* MESSAGE */}
        {message && (
          <div
            className={`mb-4 p-3 rounded text-sm ${
              type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nom complet"
            className="w-full border rounded px-3 py-2"
            required
          />

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+2126XXXXXXXX"
            className="w-full border rounded px-3 py-2"
            required
          />

          {/* AVATAR */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gray-100 overflow-hidden">
              <img
                src={preview}
                className="w-full h-full object-cover"
              />
            </div>

            <label className="cursor-pointer text-sm text-blue-600 hover:underline">
              📷 Choisir un avatar
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={onAvatarChange}
              />
            </label>
          </div>

          {/* PASSWORD */}
          <div>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              placeholder="Mot de passe"
              className="w-full border rounded px-3 py-2"
              required
            />

            <label className="flex items-center mt-2 text-sm text-gray-600">
              <input
                type="checkbox"
                onChange={() => setShowPass(!showPass)}
                className="mr-2"
              />
              Afficher le mot de passe
            </label>
          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Création..." : "Continuer"}
          </button>
        </form>
      </div>
    </div>
  );
}
