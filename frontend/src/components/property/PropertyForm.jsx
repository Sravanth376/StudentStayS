function PropertyForm({
  formData,
  onChange,
  onImageChange,
  imagePreview,
  onSubmit,
  loading,
  buttonText = "Submit",
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-6 select-none">
      {/* Title */}
      <div>
        <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Property Title</label>
        <input
          type="text"
          name="title"
          value={formData.title || ""}
          onChange={onChange}
          required
          className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400 dark:placeholder-slate-550"
          placeholder="e.g. Cozy Boys PG Near SRKR Engineering College"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Description</label>
        <textarea
          name="description"
          value={formData.description || ""}
          onChange={onChange}
          required
          rows={4}
          className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400 dark:placeholder-slate-550"
          placeholder="Describe the rooms, amenities, kitchen services, house rules..."
        />
      </div>

      {/* City & Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">City</label>
          <input
            type="text"
            name="city"
            value={formData.city || ""}
            onChange={onChange}
            required
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400 dark:placeholder-slate-550"
            placeholder="e.g. Bhimavaram"
          />
        </div>
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address || ""}
            onChange={onChange}
            required
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400 dark:placeholder-slate-550"
            placeholder="e.g. Chinna Amiram, Bhimavaram"
          />
        </div>
      </div>

      {/* Property Type & Gender Rule */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Property Type</label>
          <select
            name="property_type"
            value={formData.property_type || "HOSTEL"}
            onChange={onChange}
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all select-none cursor-pointer"
          >
            <option value="HOSTEL">Hostel</option>
            <option value="PG">PG</option>
            <option value="APARTMENT">Apartment</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Gender Rules</label>
          <select
            name="gender"
            value={formData.gender || "UNISEX"}
            onChange={onChange}
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all select-none cursor-pointer"
          >
            <option value="UNISEX">Unisex (All)</option>
            <option value="BOYS">Boys Only</option>
            <option value="GIRLS">Girls Only</option>
          </select>
        </div>
      </div>

      {/* Monthly Rent & Rooms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Monthly Rent (₹)</label>
          <input
            type="number"
            name="rent"
            value={formData.rent || ""}
            onChange={onChange}
            required
            min={0}
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400"
            placeholder="e.g. 5000"
          />
        </div>
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Available Rooms</label>
          <input
            type="number"
            name="available_rooms"
            value={formData.available_rooms || ""}
            onChange={onChange}
            required
            min={0}
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400"
            placeholder="e.g. 3"
          />
        </div>
      </div>

      {/* Amenities Checkboxes & House Rules */}
      <div>
        <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">
          Amenities
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { key: "wifi", label: "WiFi" },
            { key: "ac", label: "AC" },
            { key: "meals", label: "Meals / Mess" },
            { key: "laundry", label: "Laundry" },
            { key: "cctv", label: "CCTV" },
            { key: "security", label: "24/7 Security" },
            { key: "parking", label: "Parking" },
            { key: "power_backup", label: "Power Backup" },
            { key: "study_room", label: "Study Area" },
            { key: "tv", label: "Common TV" },
          ].map((item) => {
            const selected = (formData.amenities || []).includes(item.key);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  const current = Array.isArray(formData.amenities) ? formData.amenities : [];
                  const next = selected
                    ? current.filter((a) => a !== item.key)
                    : [...current, item.key];
                  onChange({ target: { name: "amenities", value: next } });
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  selected
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-card text-foreground border-border hover:border-indigo-400"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">
          House Rules (Optional)
        </label>
        <textarea
          name="house_rules"
          value={formData.house_rules || ""}
          onChange={onChange}
          rows={2}
          className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400"
          placeholder="e.g. Gate closes at 10:30 PM, visitors allowed in lounge..."
        />
      </div>

      {/* Coordinates (Optional) + GPS helper */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">
            Map Coordinates (Optional)
          </span>
          <button
            type="button"
            onClick={() => {
              if (!navigator.geolocation) return;
              navigator.geolocation.getCurrentPosition((pos) => {
                onChange({ target: { name: "latitude", value: pos.coords.latitude.toFixed(6) } });
                onChange({ target: { name: "longitude", value: pos.coords.longitude.toFixed(6) } });
              });
            }}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            Use My Current GPS
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Latitude (Optional)</label>
          <input
            type="number"
            step="any"
            name="latitude"
            value={formData.latitude || ""}
            onChange={onChange}
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400"
            placeholder="e.g. 16.5449"
          />
        </div>
        <div>
          <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Longitude (Optional)</label>
          <input
            type="number"
            step="any"
            name="longitude"
            value={formData.longitude || ""}
            onChange={onChange}
            className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-slate-400"
            placeholder="e.g. 81.5212"
          />
        </div>
      </div>
      </div>

      {/* Image File Selector & Preview */}
      <div>
        <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 pl-1">Property Image</label>
        {imagePreview && (
          <div className="mb-4 overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-200">
            <img
              src={imagePreview}
              alt="Property visual preview"
              className="h-48 w-full object-cover"
            />
          </div>
        )}
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={onImageChange}
          className="w-full text-xs text-slate-500 dark:text-slate-450 file:mr-4 file:rounded-xl file:border-0 file:bg-indigo-50 dark:file:bg-indigo-950/40 file:px-4 file:py-2.5 file:text-xs file:font-bold file:text-indigo-700 dark:file:text-indigo-400 hover:file:bg-indigo-100 dark:hover:file:bg-indigo-900/60 cursor-pointer"
        />
      </div>

      {/* Form Submission */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-indigo-650 hover:bg-indigo-755 text-white py-3.5 text-xs font-bold transition shadow-stripe cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Please wait..." : buttonText}
      </button>
    </form>
  );
}

export default PropertyForm;
