"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { RiUserLine, RiMailLine, RiPhoneLine, RiGlobalLine, RiCameraLine, RiCheckLine } from "react-icons/ri";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Unable to read file."));
      }
    };
    reader.onerror = () => reject(new Error("File read error."));
    reader.readAsDataURL(file);
  });
}

function InputField({ icon: Icon, label, value, onChange, placeholder, type = "text" }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1.5">
        {label}
      </label>
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
        style={{
          background: "rgba(255,255,255,0.7)",
          border: focused ? "1.5px solid rgba(192,132,252,0.5)" : "1.5px solid rgba(192,132,252,0.2)",
          boxShadow: focused ? "0 0 0 3px rgba(192,132,252,0.1)" : "none",
        }}
      >
        <Icon className="text-gray-400 text-base shrink-0" />
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
        />
      </div>
    </div>
  );
}

export default function ProfileSettings() {
  const [form, setForm] = useState({
    name: "Ragathisri",
    email: "ragathisri@digihub.in",
    phone: "+91 98400 12345",
    website: "ragathisridigihub.com",
    bio: "AI-powered digital marketing expert helping brands grow online.",
  });
  const [saved, setSaved] = useState(false);
  const [photoDataUrl, setPhotoDataUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedPhoto = localStorage.getItem("digihub_profile_photo");
    if (savedPhoto) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhotoDataUrl(savedPhoto);
    }
  }, []);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleChoosePhoto = () => fileInputRef.current?.click();

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error("Unsupported format. Please upload JPG, PNG, or WEBP.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image must be 5MB or smaller.");
      return;
    }

    setUploading(true);
    try {
      const dataUrl = await readFileAsDataURL(file);
      localStorage.setItem("digihub_profile_photo", dataUrl);
      setPhotoDataUrl(dataUrl);
      toast.success("Profile photo updated successfully");
    } catch (error) {
      toast.error("Unable to upload photo. Try a different image.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const avatarFallback = form.name?.charAt(0).toUpperCase() ?? "D";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <Toaster position="top-right" />
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-base font-bold text-gray-800">Profile Settings</h2>
        <p className="text-xs text-gray-400 mt-0.5">Update your personal information</p>
      </div>

      {/* Avatar section */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
        <div className="relative">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex items-center justify-center text-white text-2xl font-black shadow-lg"
            style={{ background: "linear-gradient(135deg, #EC4899, #C084FC, #60A5FA)" }}
          >
            {photoDataUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={photoDataUrl}
                alt="Profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{avatarFallback}</span>
            )}
          </motion.div>

          <motion.button
            type="button"
            onClick={handleChoosePhoto}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="absolute -bottom-1.5 -right-1.5 w-9 h-9 rounded-lg flex items-center justify-center shadow-md border border-white"
            style={{ background: "linear-gradient(135deg, #EC4899, #C084FC)" }}
          >
            <RiCameraLine className="text-white text-sm" />
          </motion.button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoUpload}
            className="hidden"
          />

          {uploading && (
            <div className="absolute inset-0 rounded-2xl bg-slate-900/40 flex items-center justify-center">
              <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/90 text-sm font-semibold text-slate-900">
                <span className="h-3 w-3 animate-pulse rounded-full bg-purple-600" />
                Uploading...
              </div>
            </div>
          )}
        </div>

        <div className="flex-1">
          <p className="text-sm font-bold text-gray-700">{form.name}</p>
          <p className="text-xs text-gray-400 mb-2">{form.email}</p>
          <motion.button
            type="button"
            onClick={handleChoosePhoto}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: "rgba(192,132,252,0.1)",
              color: "#A855F7",
              border: "1px solid rgba(192,132,252,0.2)",
            }}
          >
            Change Photo
          </motion.button>
        </div>
      </div>

      {/* Form fields */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            icon={RiUserLine} label="Full Name"
            value={form.name} onChange={set("name")}
            placeholder="Your full name"
          />
          <InputField
            icon={RiPhoneLine} label="Phone"
            value={form.phone} onChange={set("phone")}
            placeholder="+91 98400 00000"
          />
        </div>

        <InputField
          icon={RiMailLine} label="Email Address"
          type="email" value={form.email} onChange={set("email")}
          placeholder="you@example.com"
        />

        <InputField
          icon={RiGlobalLine} label="Website"
          value={form.website} onChange={set("website")}
          placeholder="yourwebsite.com"
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1.5">
            Bio
          </label>
          <textarea
            rows={3}
            value={form.bio}
            onChange={set("bio")}
            placeholder="Tell us about yourself..."
            className="w-full px-4 py-3 rounded-xl text-sm text-gray-700 outline-none placeholder-gray-400 resize-none"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1.5px solid rgba(192,132,252,0.2)",
            }}
          />
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white"
            style={{
              background: saved
                ? "linear-gradient(90deg, #34D399, #10B981)"
                : "linear-gradient(90deg, #EC4899, #C084FC)",
              boxShadow: "0 4px 14px rgba(192,132,252,0.35)",
              transition: "background 0.3s ease",
            }}
          >
            {saved ? <><RiCheckLine /> Saved!</> : "Save Changes"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
