// components/products/new/Step3Images.tsx
import React, { useState } from 'react';

interface Step3ImagesProps {
  formData: any;
  updateFormData: (field: string, value: any) => void;
  handleMainImageChange: (file: File) => void;
  handleGalleryChange: (files: File[]) => void;
  removeGalleryImage: (index: number) => void;
}

const Step3Images: React.FC<Step3ImagesProps> = ({
  formData,
  updateFormData,
  handleMainImageChange,
  handleGalleryChange,
  removeGalleryImage
}) => {
  const [previewMain, setPreviewMain] = useState<string>("");
  const [previewsGallery, setPreviewsGallery] = useState<string[]>([]);

  // Gestion de l'image principale
  const onMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleMainImageChange(file);
      setPreviewMain(URL.createObjectURL(file));
    }
  };

  // Gestion de la galerie
  const onGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      
      // Limite à 10 images
      if (files.length + formData.gallery.length > 10) {
        alert("Maximum 10 images pour la galerie");
        return;
      }
      
      handleGalleryChange(files);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setPreviewsGallery(prev => [...prev, ...newPreviews]);
    }
  };

  // Suppression d'image de la galerie
  const onRemoveGalleryImage = (index: number) => {
    removeGalleryImage(index);
    const newPreviews = [...previewsGallery];
    newPreviews.splice(index, 1);
    setPreviewsGallery(newPreviews);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Images et publication</h2>
        <p className="text-gray-600 mb-6">Ajoutez des photos de qualité pour attirer plus de voyageurs</p>
      </div>

      <div className="space-y-8">
        {/* Image principale */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Image principale *
          </h3>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 transition">
            <input
              type="file"
              accept="image/*"
              onChange={onMainImageChange}
              className="hidden"
              id="mainImage"
            />
            <label htmlFor="mainImage" className="cursor-pointer block">
              {previewMain ? (
                <div className="flex flex-col items-center">
                  <img
                    src={previewMain}
                    alt="Preview"
                    className="max-w-full max-h-96 object-contain rounded-lg mb-4"
                  />
                  <button
                    type="button"
                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium hover:bg-blue-200 transition"
                  >
                    Changer l'image
                  </button>
                </div>
              ) : (
                <div className="text-gray-500">
                  <div className="text-5xl mb-4">📷</div>
                  <p className="font-medium text-lg mb-2">Ajoutez une photo principale</p>
                  <p className="text-sm">C'est la première image que verront les voyageurs</p>
                  <p className="text-xs mt-1">Format recommandé : 1200×800 pixels, max 5MB</p>
                  <button
                    type="button"
                    className="mt-4 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition"
                  >
                    Choisir une image
                  </button>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Galerie d'images */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Galerie d'images ({formData.gallery.length}/10)
          </h3>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 transition mb-6">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={onGalleryChange}
              className="hidden"
              id="gallery"
            />
            <label htmlFor="gallery" className="cursor-pointer block">
              <div className="text-gray-500">
                <div className="text-5xl mb-4">🖼️</div>
                <p className="font-medium text-lg mb-2">Ajouter plusieurs photos</p>
                <p className="text-sm">Montrez les différentes pièces et angles de votre logement</p>
                <p className="text-xs mt-1">Maximum 10 images, 5MB chacune</p>
                <button
                  type="button"
                  className="mt-4 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition"
                >
                  Choisir des images
                </button>
              </div>
            </label>
          </div>

          {/* Prévisualisation de la galerie */}
          {previewsGallery.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                Images ajoutées
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {previewsGallery.map((src, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={src}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveGalleryImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-600"
                    >
                      ×
                    </button>
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      Image {index + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Conseils pour les photos */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h4 className="text-lg font-medium text-blue-800 mb-3">💡 Conseils pour de belles photos</h4>
          <ul className="space-y-2 text-blue-700 text-sm">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Utilisez la lumière naturelle pour des photos plus claires</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Photographiez chaque pièce sous différents angles</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Montrez les équipements importants (cuisine, salle de bain, etc.)</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Nettoyez l'espace avant de prendre les photos</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Évitez les photos floues ou trop sombres</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Step3Images;