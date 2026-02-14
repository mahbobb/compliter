// components/products/new/Step1BasicInfo.tsx
import React, { useEffect } from 'react';

interface Step1BasicInfoProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
  cities: any[];
  categories: any[];
}

const Step1BasicInfo: React.FC<Step1BasicInfoProps> = ({
  formData,
  updateFormData,
  cities,
  categories
}) => {
  // Log pour débogage
  useEffect(() => {
    console.log("🔍 Step1BasicInfo - Cities:", cities);
    console.log("🔍 Step1BasicInfo - Categories:", categories);
    console.log("🔍 Step1BasicInfo - Form cityId:", formData.cityId);
    console.log("🔍 Step1BasicInfo - Form categoryId:", formData.categoryId);
  }, [cities, categories, formData.cityId, formData.categoryId]);

  // Filtres pour les sélecteurs dépendants avec sécurité
  const selectedCity = cities?.find(city => city.id === parseInt(formData.cityId));
  const sectors = selectedCity?.sectors || [];
  
  const selectedCategory = categories?.find(cat => cat.id === parseInt(formData.categoryId));
  const subcategories = selectedCategory?.subcategories || [];

  console.log("📍 Selected city:", selectedCity);
  console.log("📍 Selected category:", selectedCategory);
  console.log("📍 Sectors count:", sectors.length);
  console.log("📍 Subcategories count:", subcategories.length);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Informations de base</h2>
        <p className="text-gray-600 mb-6">Renseignez les informations principales de votre produit</p>
      </div>

      <div className="space-y-4">
        {/* Titre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Titre du produit *
          </label>
          <input
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="Ex: Magnifique appartement avec vue mer"
            value={formData.title}
            onChange={(e) => updateFormData("title", e.target.value)}
            maxLength={100}
            required
          />
          <p className="text-xs text-gray-500 mt-1">Maximum 100 caractères</p>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description détaillée *
          </label>
          <textarea
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition min-h-[150px]"
            placeholder="Décrivez votre produit en détail (équipements, avantages, environnement...)"
            value={formData.description}
            onChange={(e) => updateFormData("description", e.target.value)}
            required
          />
        </div>

        {/* Prix et unité */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prix *
            </label>
            <div className="flex">
              <input
                type="number"
                step="0.01"
                min="0"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) => updateFormData("price", e.target.value)}
                required
              />
              <span className="px-4 py-3 bg-gray-50 border border-l-0 border-gray-300 rounded-r-lg text-gray-500">
                MAD
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prix par
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.pricePer}
              onChange={(e) => updateFormData("pricePer", e.target.value)}
            >
              <option value="night">Par nuit</option>
              <option value="week">Par semaine</option>
              <option value="month">Par mois</option>
            </select>
          </div>
        </div>

        {/* Ville et secteur */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ville *
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.cityId}
              onChange={(e) => {
                console.log("Ville sélectionnée:", e.target.value);
                updateFormData("cityId", e.target.value);
              }}
              required
            >
              <option value="">Sélectionnez une ville</option>
              {cities?.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              )) || []}
            </select>
            <div className="mt-1 text-xs text-gray-500">
              {cities?.length ? `${cities.length} villes disponibles` : 'Chargement des villes...'}
              {selectedCity && ` • Sélection: ${selectedCity.name}`}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Secteur / Quartier
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:opacity-50"
              value={formData.sectorId}
              onChange={(e) => {
                console.log("Secteur sélectionné:", e.target.value);
                updateFormData("sectorId", e.target.value);
              }}
              disabled={!formData.cityId}
            >
              <option value="">
                {formData.cityId 
                  ? `Sélectionnez un secteur (${sectors.length} disponibles)` 
                  : "Choisissez d'abord une ville"
                }
              </option>
              {sectors.map((sector: any) => (
                <option key={sector.id} value={sector.id}>
                  {sector.name}
                </option>
              ))}
            </select>
            {selectedCity && (
              <div className="mt-1 text-xs text-gray-500">
                {sectors.length} secteurs disponibles pour {selectedCity.name}
              </div>
            )}
          </div>
        </div>

        {/* Catégorie et sous-catégorie */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Catégorie *
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.categoryId}
              onChange={(e) => {
                console.log("Catégorie sélectionnée:", e.target.value);
                updateFormData("categoryId", e.target.value);
              }}
              required
            >
              <option value="">Sélectionnez une catégorie</option>
              {categories?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              )) || []}
            </select>
            <div className="mt-1 text-xs text-gray-500">
              {categories?.length ? `${categories.length} catégories disponibles` : 'Chargement des catégories...'}
              {selectedCategory && ` • Sélection: ${selectedCategory.name}`}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sous-catégorie
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition disabled:opacity-50"
              value={formData.subCategoryId}
              onChange={(e) => {
                console.log("Sous-catégorie sélectionnée:", e.target.value);
                updateFormData("subCategoryId", e.target.value);
              }}
              disabled={!formData.categoryId}
            >
              <option value="">
                {formData.categoryId 
                  ? `Sélectionnez une sous-catégorie (${subcategories.length} disponibles)` 
                  : "Choisissez d'abord une catégorie"
                }
              </option>
              {subcategories.map((sub: any) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
            {selectedCategory && (
              <div className="mt-1 text-xs text-gray-500">
                {subcategories.length} sous-catégories disponibles pour {selectedCategory.name}
              </div>
            )}
          </div>
        </div>

        {/* Adresse */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Adresse complète
          </label>
          <input
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="Ex: Rue Mohamed V, N°123"
            value={formData.address}
            onChange={(e) => updateFormData("address", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Step1BasicInfo;