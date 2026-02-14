// components/products/new/Step2Details.tsx
import React from 'react';

interface Step2DetailsProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
}

const Step2Details: React.FC<Step2DetailsProps> = ({
  formData,
  updateFormData
}) => {
  // Récupérer la position géographique
  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          updateFormData("latitude", position.coords.latitude.toString());
          updateFormData("longitude", position.coords.longitude.toString());
        },
        (error) => {
          console.error("Erreur géolocalisation:", error);
          alert("Impossible de récupérer votre position");
        }
      );
    } else {
      alert("La géolocalisation n'est pas supportée par votre navigateur");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Détails du logement</h2>
        <p className="text-gray-600 mb-6">Ajoutez les caractéristiques de votre logement</p>
      </div>

      <div className="space-y-6">
        {/* Capacité */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">Capacité</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Voyageurs maximum
              </label>
              <input
                type="number"
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                value={formData.maxGuests}
                onChange={(e) => updateFormData("maxGuests", e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Chambres
              </label>
              <input
                type="number"
                min="0"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                value={formData.bedrooms}
                onChange={(e) => updateFormData("bedrooms", e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Salles de bain
              </label>
              <input
                type="number"
                min="0"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                value={formData.bathrooms}
                onChange={(e) => updateFormData("bathrooms", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Géolocalisation */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">Localisation précise</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-medium text-gray-700">
                Coordonnées GPS (optionnel)
              </label>
              <button
                type="button"
                onClick={handleGetCurrentLocation}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                📍 Utiliser ma position actuelle
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Latitude
                </label>
                <input
                  type="number"
                  step="any"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Ex: 33.5731"
                  value={formData.latitude}
                  onChange={(e) => updateFormData("latitude", e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Longitude
                </label>
                <input
                  type="number"
                  step="any"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Ex: -7.5898"
                  value={formData.longitude}
                  onChange={(e) => updateFormData("longitude", e.target.value)}
                />
              </div>
            </div>
            
            <p className="text-xs text-gray-500">
              Ces coordonnées permettent aux voyageurs de localiser précisément votre logement sur la carte
            </p>
          </div>
        </div>

        {/* Options de publication */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">Options de publication</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isFeatured"
                className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                checked={formData.isFeatured}
                onChange={(e) => updateFormData("isFeatured", e.target.checked)}
              />
              <label htmlFor="isFeatured" className="ml-3 text-sm text-gray-700">
                Mettre en vedette (ce produit sera mis en avant sur la plateforme)
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Statut de publication
              </label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                value={formData.status}
                onChange={(e) => updateFormData("status", e.target.value)}
              >
                <option value="active">Actif (visible par tous)</option>
                <option value="inactive">Inactif (non visible)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step2Details;