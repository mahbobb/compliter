"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import AuthModal from "@/components/AuthModal";
import RegisterModal from "@/components/RegisterModal";
import Link from "next/link";

interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string | null;
  role?: string;
}

export default function TopNav() {
  const [me, setMe] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notificationCount, setNotificationCount] = useState(0);

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);

  /* ================= FETCH USER ================= */
  useEffect(() => {
    fetch("/api/me", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setMe(data.user || null);
        if (data.user?.role === "admin") {
          // Fetch notification count for admin
          fetch("/api/notifications/count")
            .then(res => res.json())
            .then(data => setNotificationCount(data.count))
            .catch(() => setNotificationCount(0));
        }
      })
      .catch(() => setMe(null))
      .finally(() => setLoading(false));
  }, []);

  /* ================= CLOSE MENU ON OUTSIDE CLICK ================= */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= LOGOUT ================= */
  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setMe(null);
    setOpenMenu(false);
    router.push("/");
  };

  /* ================= NAVIGATION HANDLERS ================= */
  const navigateToAdmin = () => {
    router.push("/admin/dashboard");
    setOpenMenu(false);
  };

  const navigateToProducts = () => {
    router.push("/products");
    setOpenMenu(false);
  };

  const navigateToBookings = () => {
    router.push("/reservations/my");
    setOpenMenu(false);
  };

  const navigateToUsers = () => {
    router.push("/dashboard");
    setOpenMenu(false);
  };

  const navigateToProfile = () => {
    router.push("/profile");
    setOpenMenu(false);
  };

  const navigateToDashboard = () => {
    if (me?.role === "admin") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
    setOpenMenu(false);
  };

  /* ================= AVATAR ================= */
  const avatarUrl = me?.avatar
    ? me.avatar
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(
        me?.name || "U"
      )}&background=0D8ABC&color=fff`;

  return (
    <>
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* LOGO + NAV LINKS */}
          <div className="flex items-center gap-8">
            {/* LOGO */}
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Abrajeimmo"
                width={120}
                height={40}
                className="h-9 w-auto"
                priority
              />
              <span className="font-bold text-blue-600 text-lg hidden sm:inline">
                Abrajeimmo
              </span>
            </Link>

            {/* NAVIGATION LINKS */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Accueil
              </Link>
              <Link
                href="/products"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Tous les produits
              </Link>
              {me && (
                <Link
                  href="/bookings"
                  className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                >
                  Mes réservations
                </Link>
              )}
              {me?.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  Admin
                </Link>
              )}
            </nav>
          </div>

          {/* USER ACTIONS */}
          <div className="flex items-center gap-3">
            {/* NOTIFICATION BELL (Admin only) */}
            {me?.role === "admin" && notificationCount > 0 && (
              <button
                onClick={() => router.push("/admin/notifications")}
                className="relative p-2 hover:bg-gray-100 rounded-full"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notificationCount}
                </span>
              </button>
            )}

            {/* ADD PRODUCT BUTTON */}
            {me && (
              <Link
                href="/products/new"
                className="hidden sm:inline-flex items-center gap-1 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="hidden lg:inline">Ajouter</span>
              </Link>
            )}

            {/* USER MENU */}
            {!loading && me ? (
              <div className="relative" ref={menuRef}>
                {/* USER BUTTON */}
                <button
                  onClick={() => setOpenMenu((v) => !v)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <img
                    src={avatarUrl}
                    alt={me.name}
                    className="w-8 h-8 rounded-full object-cover border"
                  />
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium">{me.name}</p>
                    <p className="text-xs text-gray-500">
                      {me.role === "admin" ? "Administrateur" : "Utilisateur"}
                    </p>
                  </div>
                  <svg
                    className={`w-4 h-4 text-gray-500 transition-transform ${openMenu ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* DROPDOWN MENU */}
                {openMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border rounded-xl shadow-lg z-50 overflow-hidden">
                    {/* USER INFO */}
                    <div className="p-4 border-b">
                      <div className="flex items-center gap-3">
                        <img
                          src={avatarUrl}
                          alt={me.name}
                          className="w-12 h-12 rounded-full object-cover border"
                        />
                        <div>
                          <p className="font-semibold">{me.name}</p>
                          <p className="text-sm text-gray-500">{me.email}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
                            me.role === "admin" 
                              ? "bg-purple-100 text-purple-800" 
                              : "bg-gray-100 text-gray-800"
                          }`}>
                            {me.role === "admin" ? "Administrateur" : "Utilisateur"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* MENU ITEMS */}
                    <div className="p-2">
                      <button
                        onClick={navigateToDashboard}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                        {me.role === "admin" ? "Tableau de bord admin" : "Mon tableau de bord"}
                      </button>

                      <button
                        onClick={navigateToProducts}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                        Tous les produits
                      </button>

                      <button
                        onClick={navigateToBookings}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Mes réservations
                      </button>

                      {me.role === "admin" && (
                        <>
                          <div className="border-t my-2"></div>
                          <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Administration
                          </p>
                          <button
                            onClick={navigateToUsers}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                            </svg>
                            Gestion des utilisateurs
                          </button>
                          <button
                            onClick={() => {
                              router.push("/admin/products");
                              setOpenMenu(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Modération des produits
                          </button>
                          <button
                            onClick={() => {
                              router.push("/admin/bookings");
                              setOpenMenu(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Gestion des réservations
                          </button>
                        </>
                      )}

                      <div className="border-t my-2"></div>
                      <button
                        onClick={navigateToProfile}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        Mon profil
                      </button>
                      <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Déconnexion
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={() => setShowLogin(true)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Se connecter
                </button>

                <button
                  onClick={() => setShowRegister(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  S'inscrire
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t py-2 px-4 flex justify-around z-40">
        <Link
          href="/"
          className="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <span className="text-xs mt-1">Accueil</span>
        </Link>
        <Link
          href="/products"
          className="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span className="text-xs mt-1">Produits</span>
        </Link>
        {me && (
          <>
            <Link
              href="/bookings"
              className="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs mt-1">Réservations</span>
            </Link>
            <button
              onClick={() => router.push("/products/new")}
              className="flex flex-col items-center p-2 text-blue-600"
            >
              <div className="bg-blue-600 text-white p-2 rounded-full">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="text-xs mt-1">Ajouter</span>
            </button>
          </>
        )}
      </div>

      {/* MODALS */}
      <AuthModal open={showLogin} onClose={() => setShowLogin(false)} />
      <RegisterModal open={showRegister} onClose={() => setShowRegister(false)} />
    </>
  );
}