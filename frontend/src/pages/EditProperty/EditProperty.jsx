import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPropertyById, updateProperty } from "@/services/propertyService";
import PropertyForm from "@/components/property/PropertyForm";
import { useAuth } from "@/context/AuthContext";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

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
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchPropertyDetails = async () => {
      try {
        setLoading(true);
        const data = await getPropertyById(id);

        // Security check: verify user ownership
        if (data.owner && user && data.owner !== user.id) {
          setError("You do not have authorization to edit this property listing.");
          setLoading(false);
          setTimeout(() => {
            navigate("/owner/dashboard");
          }, 3000);
          return;
        }

        setFormData({
          title: data.title || "",
          description: data.description || "",
          city: data.city || "",
          address: data.address || "",
          property_type: data.property_type || "HOSTEL",
          gender: data.gender || "UNISEX",
          rent: data.rent || "",
          available_rooms: data.available_rooms || "",
          latitude: data.latitude || "",
          longitude: data.longitude || "",
          amenities: Array.isArray(data.amenities) ? data.amenities : [],
          house_rules: data.house_rules || "",
        });
        if (data.image) {
          setImagePreview(data.image);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load property details. Please check the property ID.");
      } finally {
        setLoading(false);
      }
    };
    fetchPropertyDetails();
  }, [id, user, navigate]);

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
    setSaving(true);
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

      await updateProperty(id, data);
      setSuccess("Property updated successfully! Redirecting...");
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
          "Failed to update property. Please verify your inputs."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-500 font-medium animate-pulse">Loading property details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Edit Property</h1>
        <p className="mt-2 text-sm text-gray-500">
          Update your property listing information. Make sure the rent and available rooms are accurate.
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
          loading={saving}
          buttonText="Save Changes"
        />

        <div className="mt-4">
          <button
            type="button"
            onClick={() => navigate("/owner/my-properties")}
            className="w-full rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProperty;
