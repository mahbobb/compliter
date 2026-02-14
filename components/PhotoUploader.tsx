'use client';

import { useRef, useState } from "react";

export default function PhotoUploader({
  photos,
  setPhotos,
}: {
  photos: File[];
  setPhotos: (files: File[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [drag, setDrag] = useState(false);

  function addFiles(fileList: FileList | null) {
    if (!fileList) return;
    const newFiles = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    setPhotos([...photos, ...newFiles].slice(0, 15));
  }

  return (
    <div className="space-y-4">
      <div
        className={
          "rounded-lg border-2 border-dashed p-10 text-center cursor-pointer " +
          (drag ? "bg-blue-50 border-blue-400" : "bg-white border-gray-300")
        }
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <div className="text-2xl">📷</div>
        <div className="mt-2 text-sm text-gray-600">
          Faites glisser une image à télécharger ou cliquez pour en rechercher une
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {photos.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {photos.map((f, idx) => (
            <div key={idx} className="rounded-lg border bg-gray-50 p-2">
              <div className="text-xs text-gray-700 truncate">{f.name}</div>
              <button
                className="mt-2 text-xs text-red-600 hover:underline"
                onClick={() => setPhotos(photos.filter((_, i) => i !== idx))}
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="text-sm text-blue-700 bg-blue-50 border border-blue-100 rounded-lg p-4">
        Réorganisez les photos pour modifier la couverture
      </p>
    </div>
  );
}
