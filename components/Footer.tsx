import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" className="h-10" />
              <span className="text-xl font-bold text-white">Abrajeimmo</span>
            </div>
            <p className="text-sm text-gray-300">
              Plateforme immobilière moderne au Maroc.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/">Accueil</Link></li>
              <li><Link href="/ads/create">Publier une annonce</Link></li>
              <li><Link href="/ads/mine">Mes annonces</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>📍 Maroc</li>
              <li>📞 +212 6 80 04 00 02</li>
              <li>✉ contact@abrajeimmo.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Abrajeimmo. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
