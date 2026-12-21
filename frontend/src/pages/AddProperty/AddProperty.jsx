import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProperty } from "@/services/propertyService";
import PropertyForm from "@/components/property/PropertyForm";

function AddProperty() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    city: "",
    address: "",
    property_type: "HOSTEL",
    gender: "UNISEX",
    rent: "",
    available_rooms: "",
    latitude: "",
    longitude: "",
    amenities: [],
    house_rules: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        // Exclude empty coordinate inputs to avoid validation errors
        if ((key === "latitude" || key === "longitude") && formData[key] === "") {
          return;
        }
        if (key === "amenities") {
          data.append("amenities", JSON.stringify(formData.amenities || []));
          return;
        }
        data.append(key, formData[key]);
      });
      if (imageFile) {
        data.append("image", imageFile);
      }
      galleryFiles.forEach((file) => {
        data.append("gallery_images", file);
      });

      await addProperty(data);
      setSuccess("Property Added Successfully ✅");
      setTimeout(() => {
        navigate("/owner/my-properties");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail ||
          Object.entries(err.response?.data || {})
            .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(" ") : msgs}`)
            .join(" | ") ||
          "Failed to add property"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Add Property</h1>
        <p className="mt-2 text-sm text-gray-500">
          List your property on StudentStay to start receiving booking requests from students.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
            {success}
          </div>
        )}

        <PropertyForm
          formData={formData}
          onChange={handleChange}
          onImageChange={handleImageChange}
          imagePreview={imagePreview}
          onSubmit={handleSubmit}
          loading={loading}
          buttonText="Add Property"
        />

        <div className="mt-4">
          <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2 pl-1">
            Additional Gallery Photos (Optional)
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
            className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground"
          />
          {galleryFiles.length > 0 && (
            <p className="mt-1 text-xs text-indigo-600 font-semibold">
              {galleryFiles.length} extra photo(s) selected
            </p>
          )}
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => navigate("/owner/dashboard")}
            className="w-full rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddProperty;