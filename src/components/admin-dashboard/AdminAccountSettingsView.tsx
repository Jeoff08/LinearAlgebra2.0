import React, { useState, useEffect, type FormEvent } from "react";
import {
  User,
  AtSign,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Save,
  Mail,
  Camera,
  Trash2,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../context/AuthContext";

export const AdminAccountSettingsView: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [showPhotoPreviewModal, setShowPhotoPreviewModal] = useState(false);
  const [showRemovePhotoConfirmModal, setShowRemovePhotoConfirmModal] = useState(false);
  const [removingPhoto, setRemovingPhoto] = useState(false);

  const [checking, setChecking] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setUsername(user.username || "");
      setEmail(user.email || "");
      setAvatarUrl(user.avatar_url || "");
    }
  }, [user]);

  const trimmedName = name.trim();
  const trimmedUsername = username.trim().toLowerCase().replace(/\s+/g, "");
  const trimmedEmail = email.trim().toLowerCase();
  const isNameChanged = trimmedName !== (user?.name || "").trim();
  const isUsernameChanged =
    trimmedUsername !== (user?.username || "").trim().toLowerCase();
  const isEmailChanged =
    trimmedEmail !== (user?.email || "").trim().toLowerCase();
  const isPhotoChanged = avatarUrl !== (user?.avatar_url || "");
  const isPasswordChanged = Boolean(newPassword);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setSuccessMsg(null);
    setIsUploadingPhoto(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxDim = 320;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            setAvatarUrl(canvas.toDataURL("image/jpeg", 0.85));
          } else {
            setAvatarUrl(result);
          }
          setIsUploadingPhoto(false);
        };
        img.onerror = () => {
          setAvatarUrl(result);
          setIsUploadingPhoto(false);
        };
        img.src = result;
      } else {
        setIsUploadingPhoto(false);
      }
    };
    reader.onerror = () => {
      setIsUploadingPhoto(false);
      setErrorMsg("Failed to read image file.");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!trimmedName) {
      setErrorMsg("Display name cannot be empty.");
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (newPassword || confirmPassword) {
      if (newPassword.length < 6) {
        setErrorMsg("New password must be at least 6 characters.");
        return;
      }
      if (newPassword !== confirmPassword) {
        setErrorMsg("Passwords do not match.");
        return;
      }
    }

    if (
      !isNameChanged &&
      !isUsernameChanged &&
      !isEmailChanged &&
      !isPhotoChanged &&
      !isPasswordChanged
    ) {
      setErrorMsg("No changes detected to save.");
      return;
    }

    if (!supabase || !user?.id) {
      setErrorMsg("Supabase session not found.");
      return;
    }

    setChecking(true);
    try {
      if (isEmailChanged) {
        const { data: existingEmail } = await supabase
          .from("profiles")
          .select("id")
          .ilike("email", trimmedEmail)
          .neq("id", user.id)
          .maybeSingle();

        if (existingEmail) {
          setErrorMsg("That email address is already in use.");
          setChecking(false);
          return;
        }
      }

      if (trimmedUsername && isUsernameChanged) {
        const { data: existing } = await supabase
          .from("profiles")
          .select("id")
          .ilike("username", trimmedUsername)
          .neq("id", user.id)
          .maybeSingle();

        if (existing) {
          setErrorMsg("That username is already taken. Please choose another.");
          setChecking(false);
          return;
        }
      }
      setShowConfirmModal(true);
    } catch (err: any) {
      setErrorMsg(err?.message || "Failed to verify account details.");
    } finally {
      setChecking(false);
    }
  };

  const executeSaveChanges = async () => {
    if (!supabase || !user?.id) {
      setShowConfirmModal(false);
      setErrorMsg("Supabase session not found.");
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      let emailUsedFallbackConfirm = false;

      if (isEmailChanged) {
        const { error: rpcEmailErr } = await supabase.rpc("update_admin_email", {
          new_email: trimmedEmail,
        });

        if (rpcEmailErr) {
          const msg = (rpcEmailErr.message || "").toLowerCase();
          const missingRpc =
            msg.includes("could not find the function") ||
            msg.includes("does not exist") ||
            rpcEmailErr.code === "PGRST202";

          if (!missingRpc) {
            throw rpcEmailErr;
          }

          // Fallback to standard Supabase Auth email update if RPC isn't deployed yet
          const { error: authEmailErr } = await supabase.auth.updateUser({
            email: trimmedEmail,
          });
          if (authEmailErr) throw authEmailErr;
          emailUsedFallbackConfirm = true;
        } else {
          await supabase.auth.refreshSession();
        }
      }

      const authPayload: {
        password?: string;
        data: { name: string; username: string };
      } = {
        data: {
          name: trimmedName,
          username: trimmedUsername,
        },
      };
      if (newPassword) {
        authPayload.password = newPassword;
      }

      const { error: authErr } = await supabase.auth.updateUser(authPayload);
      if (authErr) throw authErr;

      const profileUpdate: Record<string, string> = {
        name: trimmedName,
        username: trimmedUsername,
        email: trimmedEmail,
        avatar_url: avatarUrl,
      };
      if (newPassword) {
        profileUpdate.plain_password = newPassword;
      }

      const { error: profileErr } = await supabase
        .from("profiles")
        .update(profileUpdate)
        .eq("id", user.id);

      if (profileErr) {
        const fallbackUpdate: Record<string, string> = {
          name: trimmedName,
          email: trimmedEmail,
          avatar_url: avatarUrl,
        };
        if (newPassword) fallbackUpdate.plain_password = newPassword;
        const { error: fbErr } = await supabase
          .from("profiles")
          .update(fallbackUpdate)
          .eq("id", user.id);
        if (fbErr) throw fbErr;
      }

      await refreshUser();
      setNewPassword("");
      setConfirmPassword("");
      setShowConfirmModal(false);
      setSuccessMsg(
        emailUsedFallbackConfirm
          ? "Admin profile updated! Please check your new email inbox to confirm the email change if required by Supabase."
          : "Admin profile and account settings saved successfully!"
      );
    } catch (err: any) {
      setShowConfirmModal(false);
      setErrorMsg(err?.message || "Failed to update admin account.");
    } finally {
      setSaving(false);
    }
  };

  const adminInitial = (trimmedName || user?.name || "A")
    .charAt(0)
    .toUpperCase();

  return (
    <div className="w-full px-4 sm:px-6 py-5 sm:py-7 flex flex-col gap-6 pb-24">
      {/* Settings Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-[#161F30] border border-[#ECEFF3] dark:border-slate-700 rounded-[26px] p-4 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col gap-6"
      >
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Top Section: Avatar on Left, Controls + Display Name & Username on Right */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-5 lg:gap-7 pb-6 border-b border-gray-100 dark:border-slate-700/60">
          {/* Left: Profile Image */}
          <div className="shrink-0 relative">
            <button
              type="button"
              onClick={() => avatarUrl && setShowPhotoPreviewModal(true)}
              disabled={!avatarUrl}
              className={`w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-gray-200 dark:border-slate-700 shadow-sm bg-gray-50 dark:bg-slate-800 flex items-center justify-center ${
                avatarUrl
                  ? "cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#166534]/50"
                  : "cursor-default"
              }`}
              title={avatarUrl ? "Click to preview profile photo" : undefined}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Admin Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#166534] text-white font-extrabold text-3xl sm:text-4xl flex items-center justify-center">
                  {adminInitial}
                </div>
              )}
            </button>
            <input
              id="admin-avatar-upload-input"
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>

          {/* Right: Profile Photo Controls + Display Name & Username */}
          <div className="flex-1 min-w-0 w-full flex flex-col gap-3.5 sm:gap-4">
            <div className="flex flex-col items-center lg:items-start gap-1.5 sm:gap-2 text-center lg:text-left">
              <h3 className="text-sm sm:text-base font-bold text-[#1F242D] dark:text-slate-100">
                Profile Photo
              </h3>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-0.5 sm:mt-1">
                <label
                  htmlFor="admin-avatar-upload-input"
                  className="px-3.5 sm:px-4 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-800 dark:text-slate-200 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>
                    {isUploadingPhoto
                      ? "Processing..."
                      : avatarUrl
                      ? "Change Photo"
                      : "Upload Photo"}
                  </span>
                </label>

                {avatarUrl && (
                  <button
                    type="button"
                    onClick={() => setShowRemovePhotoConfirmModal(true)}
                    className="px-3.5 sm:px-4 py-2 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 w-full text-left">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-1.5">
                  Display Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter display name"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-sm font-medium text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#166534]"
                  />
                </div>
                <p className="text-[11px] text-gray-400 dark:text-slate-500 mt-1">
                  Displayed in the admin header and dashboard.
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-1.5">
                  Username (For Login)
                </label>
                <div className="relative">
                  <AtSign className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. admin_math"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-sm font-medium text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#166534]"
                  />
                </div>
                <p className="text-[11px] text-gray-400 dark:text-slate-500 mt-1">
                  Can be used instead of email when signing in.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Info Strip (Editable Admin Email & Role) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 dark:bg-slate-800/40 border border-gray-200/80 dark:border-slate-700/60 rounded-2xl p-4">
          <div className="min-w-0">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-1.5">
              Email Address (For Login)
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gmail.com"
                required
                className="w-full pl-10 pr-3.5 py-2 rounded-xl bg-white dark:bg-slate-900/70 border border-gray-200 dark:border-slate-700 text-xs sm:text-sm font-bold text-[#1F242D] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#166534]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0 md:pt-4">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-400">
                Account Role
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#1F242D] dark:text-slate-100">
                Administrator
              </p>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="pt-2 space-y-3">
          <div>
            <h3 className="text-sm font-extrabold text-[#111827] dark:text-slate-100">
              Change Password
            </h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
              Leave blank if you want to keep your current password.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (min. 6 characters)"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-sm font-medium text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#166534]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 text-sm font-medium text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#166534]"
              />
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end">
          <button
            type="submit"
            disabled={checking || saving || isUploadingPhoto}
            className="px-6 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532d] text-white text-xs sm:text-sm font-bold shadow-sm transition flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {checking ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{checking ? "Checking..." : "Save Profile"}</span>
          </button>
        </div>
      </form>

      {/* Pre-Save Check & Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="w-full max-w-md bg-white dark:bg-[#161F30] rounded-[28px] p-6 sm:p-7 shadow-2xl border border-gray-100 dark:border-slate-700 flex flex-col"
            >
              <div className="flex flex-col items-center text-center mb-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-[#166534] dark:text-emerald-400 flex items-center justify-center mb-3 shadow-inner">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-[#1F242D] dark:text-slate-100 tracking-tight">
                  Confirm Account Changes
                </h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Please review the details below before applying your updates.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-slate-800/70 border border-gray-200 dark:border-slate-700 rounded-2xl p-4 space-y-2.5 text-xs mb-6">
                {isPhotoChanged && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-gray-500 dark:text-slate-400">
                      Profile Photo
                    </span>
                    <span className="font-bold text-[#166534] dark:text-emerald-400">
                      {avatarUrl ? "New photo selected" : "Removed"}
                    </span>
                  </div>
                )}
                {isNameChanged && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-gray-500 dark:text-slate-400">
                      Display Name
                    </span>
                    <span className="font-bold text-gray-900 dark:text-slate-100 truncate max-w-[210px]">
                      {trimmedName}
                    </span>
                  </div>
                )}
                {isUsernameChanged && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-gray-500 dark:text-slate-400">
                      Username
                    </span>
                    <span className="font-bold text-gray-900 dark:text-slate-100 truncate max-w-[210px]">
                      {trimmedUsername ? `@${trimmedUsername}` : "Cleared"}
                    </span>
                  </div>
                )}
                {isEmailChanged && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-gray-500 dark:text-slate-400">
                      Email Address
                    </span>
                    <span className="font-bold text-gray-900 dark:text-slate-100 truncate max-w-[210px]">
                      {trimmedEmail}
                    </span>
                  </div>
                )}
                {isPasswordChanged && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-gray-500 dark:text-slate-400">
                      Password
                    </span>
                    <span className="font-bold text-amber-600 dark:text-amber-400">
                      Will be updated
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 w-full">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  disabled={saving}
                  className="flex-1 py-3 px-4 rounded-xl border border-gray-200 dark:border-slate-700 text-xs font-bold text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={executeSaveChanges}
                  disabled={saving}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-b from-[#15803d] via-[#166534] to-[#14532d] hover:from-[#166534] hover:to-[#052e16] text-white text-xs font-bold shadow-md shadow-[#166534]/25 transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Yes, Confirm & Save</span>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Remove Profile Photo Confirmation Modal */}
      <AnimatePresence>
        {showRemovePhotoConfirmModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="w-full max-w-md bg-white dark:bg-[#161F30] rounded-[28px] p-6 sm:p-7 shadow-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3 shadow-inner">
                <Trash2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#1F242D] dark:text-slate-100 tracking-tight">
                Remove Profile Photo?
              </h3>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-1.5 mb-6 leading-relaxed max-w-xs">
                Are you sure you want to remove your current administrator profile photo? Your account will revert to showing your initials.
              </p>

              <div className="flex items-center gap-3 w-full">
                <button
                  type="button"
                  onClick={() => setShowRemovePhotoConfirmModal(false)}
                  disabled={removingPhoto}
                  className="flex-1 py-3 px-4 rounded-xl border border-gray-200 dark:border-slate-700 text-xs font-bold text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={removingPhoto}
                  onClick={async () => {
                    setErrorMsg(null);
                    setSuccessMsg(null);
                    if (!supabase || !user?.id) {
                      setAvatarUrl("");
                      setShowRemovePhotoConfirmModal(false);
                      return;
                    }
                    setRemovingPhoto(true);
                    try {
                      const { error } = await supabase
                        .from("profiles")
                        .update({ avatar_url: "" })
                        .eq("id", user.id);
                      if (error) throw error;
                      setAvatarUrl("");
                      await refreshUser();
                      setShowRemovePhotoConfirmModal(false);
                      setSuccessMsg("Profile photo removed successfully!");
                    } catch (err: any) {
                      setShowRemovePhotoConfirmModal(false);
                      setErrorMsg(err?.message || "Failed to remove profile photo.");
                    } finally {
                      setRemovingPhoto(false);
                    }
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/25 transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60"
                >
                  {removingPhoto ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Removing...</span>
                    </>
                  ) : (
                    <span>Yes, Remove Photo</span>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Profile Photo Preview Modal */}
      <AnimatePresence>
        {showPhotoPreviewModal && avatarUrl && (
          <div
            onClick={() => setShowPhotoPreviewModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full bg-white dark:bg-[#161F30] rounded-3xl p-4 shadow-2xl border border-gray-100 dark:border-slate-700"
            >
              <button
                type="button"
                onClick={() => setShowPhotoPreviewModal(false)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={avatarUrl}
                alt="Admin Profile Preview"
                className="w-full aspect-square object-cover rounded-2xl"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminAccountSettingsView;
