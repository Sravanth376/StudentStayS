import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaRegImages, FaTimes } from "react-icons/fa";

function ImageGallery({ title, image, images = [] }) {
  const defaultImage =
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&auto=format&fit=crop&q=80";

  const galleryList = [];
  if (image) galleryList.push(image);
  if (Array.isArray(images)) {
    images.forEach((item) => {
      const url = item?.image_url || item?.image;
      if (url && !galleryList.includes(url)) {
        galleryList.push(url);
      }
    });
  }
  if (galleryList.length === 0) {
    galleryList.push(defaultImage);
  }

  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () =>
    setLightboxIndex((prev) => (prev === 0 ? galleryList.length - 1 : prev - 1));
  const nextPhoto = () =>
    setLightboxIndex((prev) => (prev === galleryList.length - 1 ? 0 : prev + 1));

  const mainPhoto = galleryList[0];
  const sidePhoto1 = galleryList[1] || "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=600&auto=format&fit=crop&q=80";
  const sidePhoto2 = galleryList[2] || "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&auto=format&fit=crop&q=80";

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-3xl overflow-hidden shadow-sm aspect-video md:aspect-[21/9]">
        <div
          onClick={() => openLightbox(0)}
          className="md:col-span-2 relative overflow-hidden group cursor-pointer"
        >
          <img
            src={mainPhoto}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            loading="lazy"
          />
        </div>
        <div className="hidden md:grid grid-rows-2 gap-4">
          <div
            onClick={() => openLightbox(galleryList[1] ? 1 : 0)}
            className="relative overflow-hidden group bg-gray-100 cursor-pointer"
          >
            <img
              src={sidePhoto1}
              alt={`${title} view 2`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              loading="lazy"
            />
          </div>
          <div
            onClick={() => openLightbox(galleryList[2] ? 2 : 0)}
            className="relative overflow-hidden group bg-gray-100 cursor-pointer"
          >
            <img
              src={sidePhoto2}
              alt={`${title} view 3`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              loading="lazy"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openLightbox(0);
              }}
              className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md border border-gray-100 px-3 py-1.5 rounded-xl text-xs font-bold text-gray-700 flex items-center gap-1.5 shadow-sm hover:bg-white cursor-pointer"
            >
              <FaRegImages className="h-4 w-4" />
              <span>{galleryList.length} {galleryList.length === 1 ? "Photo" : "Photos"}</span>
            </button>
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full bg-white/10 cursor-pointer"
            aria-label="Close gallery"
          >
            <FaTimes className="h-5 w-5" />
          </button>

          {galleryList.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute left-4 text-white/90 hover:text-white p-3 rounded-full bg-white/10 cursor-pointer"
              aria-label="Previous photo"
            >
              <FaChevronLeft className="h-5 w-5" />
            </button>
          )}

          <img
            src={galleryList[lightboxIndex]}
            alt={`${title} photo ${lightboxIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {galleryList.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-4 text-white/90 hover:text-white p-3 rounded-full bg-white/10 cursor-pointer"
              aria-label="Next photo"
            >
              <FaChevronRight className="h-5 w-5" />
            </button>
          )}

          <div className="absolute bottom-5 text-xs font-bold text-white/80">
            {lightboxIndex + 1} / {galleryList.length}
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageGallery;
