import { FaRegImages } from "react-icons/fa";

function ImageGallery({ title, image }) {
  const defaultImage = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&auto=format&fit=crop&q=80";
  const displayImage = image || defaultImage;

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-3xl overflow-hidden shadow-sm aspect-video md:aspect-[21/9]">
        <div className="md:col-span-2 relative overflow-hidden group">
          <img
            src={displayImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            loading="lazy"
          />
        </div>
        <div className="hidden md:grid grid-rows-2 gap-4">
          <div className="relative overflow-hidden group bg-gray-100">
            <img
              src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=600&auto=format&fit=crop&q=80"
              alt="Room interior details"
              className="w-full h-full object-cover transition-transform duration-505 group-hover:scale-103"
              loading="lazy"
            />
          </div>
          <div className="relative overflow-hidden group bg-gray-100">
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&auto=format&fit=crop&q=80"
              alt="Shared lounge spaces"
              className="w-full h-full object-cover transition-transform duration-505 group-hover:scale-103"
              loading="lazy"
            />
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md border border-gray-100 px-3 py-1.5 rounded-xl text-xs font-bold text-gray-700 flex items-center gap-1.5 shadow-sm">
              <FaRegImages className="h-4 w-4" />
              <span>More Photos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageGallery;
