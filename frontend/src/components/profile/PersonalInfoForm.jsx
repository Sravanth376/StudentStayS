import { useState } from "react";
import { updateUserProfile } from "@/services/profileService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FaUser } from "react-icons/fa";
import Toast from "@/components/common/Toast";

function PersonalInfoForm({ profileData, onUpdateSuccess }) {
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  const [form, setForm] = useState({
    first_name: profileData?.first_name || "",
    last_name: profileData?.last_name || "",
    phone: profileData?.phone || "",
    gender: profileData?.profile?.gender || "",
    date_of_birth: profileData?.profile?.date_of_birth || "",
    address: profileData?.profile?.address || "",
    city: profileData?.profile?.city || "",
    state: profileData?.profile?.state || "",
    country: profileData?.profile?.country || "",
    postal_code: profileData?.profile?.postal_code || "",
    bio: profileData?.profile?.bio || ""
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errors = {};
    if (!form.first_name.trim()) errors.first_name = "First name is required";
    if (!form.last_name.trim()) errors.last_name = "Last name is required";
    
    if (!form.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^\+?[0-9]{10,15}$/.test(form.phone.trim())) {
      errors.phone = "Phone must contain 10-15 digits";
    }

    if (form.date_of_birth) {
      const dob = new Date(form.date_of_birth);
      const today = new Date();
      if (dob >= today) {
        errors.date_of_birth = "Date of birth must be in the past";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSaving(true);
      const payload = {
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        phone: form.phone.trim(),
        profile: {
          gender: form.gender,
          date_of_birth: form.date_of_birth || null,
          address: form.address.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          country: form.country.trim(),
          postal_code: form.postal_code.trim(),
          bio: form.bio.trim()
        }
      };

      const updated = await updateUserProfile(payload);
      onUpdateSuccess(updated);
      setEditMode(false);
      showToast("Personal information updated successfully.", "success");
    } catch (err) {
      console.error(err);
      const apiErrors = err.response?.data || {};
      setFormErrors(apiErrors);
      showToast("Failed to save profile updates. Check inputs.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="rounded-3xl border border-gray-200 shadow-sm bg-white overflow-hidden">
      <CardHeader className="p-6 border-b border-gray-100 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-black text-gray-900 tracking-tight uppercase flex items-center gap-2">
          <FaUser className="text-indigo-650 h-4.5 w-4.5" />
          Personal Details
        </CardTitle>
        <Button
          onClick={() => setEditMode(!editMode)}
          variant="outline"
          className="rounded-xl text-xs font-bold cursor-pointer"
        >
          {editMode ? "Cancel" : "Edit Profile"}
        </Button>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* First Name */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">First Name</Label>
              <Input
                name="first_name"
                value={form.first_name}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
              {formErrors.first_name && (
                <p className="text-[10px] text-rose-500 font-bold">{formErrors.first_name}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Last Name</Label>
              <Input
                name="last_name"
                value={form.last_name}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
              {formErrors.last_name && (
                <p className="text-[10px] text-rose-500 font-bold">{formErrors.last_name}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Phone Number</Label>
              <Input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
              {formErrors.phone && (
                <p className="text-[10px] text-rose-500 font-bold">{formErrors.phone}</p>
              )}
            </div>

            {/* Gender */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Gender</Label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="w-full rounded-xl border border-gray-300 p-2.5 text-xs bg-white focus:outline-none disabled:opacity-50 select-none"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* DOB */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Date of Birth</Label>
              <Input
                name="date_of_birth"
                type="date"
                value={form.date_of_birth || ""}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
              {formErrors.date_of_birth && (
                <p className="text-[10px] text-rose-500 font-bold">{formErrors.date_of_birth}</p>
              )}
            </div>

            {/* Postal Code */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Postal Code</Label>
              <Input
                name="postal_code"
                value={form.postal_code}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2 space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Street Address</Label>
              <Input
                name="address"
                value={form.address}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">City</Label>
              <Input
                name="city"
                value={form.city}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
            </div>

            {/* State */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">State / Region</Label>
              <Input
                name="state"
                value={form.state}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
            </div>

            {/* Country */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Country</Label>
              <Input
                name="country"
                value={form.country}
                onChange={handleChange}
                disabled={!editMode || saving}
                className="rounded-xl border border-gray-300 text-xs focus:outline-none"
              />
            </div>

            {/* Bio */}
            <div className="md:col-span-2 space-y-1.5">
              <Label className="text-xs font-bold text-gray-450">Short Bio</Label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                disabled={!editMode || saving}
                rows={3}
                className="w-full rounded-xl border border-gray-300 p-3 text-xs focus:outline-none disabled:opacity-50"
                placeholder="Tell us about yourself..."
              />
            </div>

          </div>

          {editMode && (
            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold px-6 py-2.5 cursor-pointer disabled:opacity-50"
              >
                {saving ? "Saving Changes..." : "Save Changes"}
              </Button>
            </div>
          )}
        </form>
      </CardContent>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </Card>
  );
}

export default PersonalInfoForm;
