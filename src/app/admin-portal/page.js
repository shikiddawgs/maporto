"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Lock,
  Upload,
  LogOut,
  CheckCircle,
  Trash2,
  Edit3,
  LayoutGrid,
  Film,
  Loader2,
  X,
  Link2,
  User,
  ImagePlus,
  RotateCw,
  Crop,
  Image as ImageIcon,
} from "lucide-react";
import FloatingOrbs from "@/components/FloatingOrbs";
import Link from "next/link";

const PROJECT_CATEGORIES = [
  "AMV",
  "Web Project",
  "Desktop & UI",
  "Adobe Script",
  "Showcase",
];

async function uploadToServer(file, target) {
  const formData = new FormData();
  formData.append("file", file);
  if (target) formData.append("target", target);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    throw new Error(data.error || `Upload failed (${res.status})`);
  }
  return data;
}

export default function AdminPortal() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("upload");

  const handleAutoResize = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  // Profile editor & crop modal state
  const [profileName, setProfileName] = useState("KIDOSKIEE");
  const [profileRole, setProfileRole] = useState("AMV Editor · Web & UI Designer");
  const [profileAvatarUrl, setProfileAvatarUrl] = useState("/profile.png");
  const [profileAvatarFile, setProfileAvatarFile] = useState(null);
  const [profileAvatarPreview, setProfileAvatarPreview] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState("");
  const profileInputRef = useRef(null);

  const CROP_BOX_SIZE = 280;
  const [cropOpen, setCropOpen] = useState(false);
  const [cropSrc, setCropSrc] = useState("");
  const [cropDims, setCropDims] = useState({ w: 1, h: 1 });
  const [cropZoom, setCropZoom] = useState(1);
  const [cropRotation, setCropRotation] = useState(0);
  const [cropPan, setCropPan] = useState({ x: 0, y: 0 });
  const [cropDragging, setCropDragging] = useState(false);
  const [applyingCrop, setApplyingCrop] = useState(false);
  const cropDragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  // Upload project form
  const [coverSource, setCoverSource] = useState("direct"); // 'direct' or 'video'
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AMV");
  const [price, setPrice] = useState("");
  const [orderInfo, setOrderInfo] = useState("");
  const [description, setDescription] = useState("");
  const [tiktokUrl, setTiktokUrl] = useState("");
  const [igUrl, setIgUrl] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [videoDragOver, setVideoDragOver] = useState(false);

  // Cover image files
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const coverInputRef = useRef(null);

  // Local video files for extraction
  const [localVideoFile, setLocalVideoFile] = useState(null);
  const [localVideoPreview, setLocalVideoPreview] = useState("");
  const localVideoInputRef = useRef(null);

  // Projects list & edit cover replacement
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [uploadingEditCover, setUploadingEditCover] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Socials
  const [socials, setSocials] = useState([]);
  const [savingSocial, setSavingSocial] = useState(null);

  const fetchProjects = useCallback(() => {
    fetch("/api/videos")
      .then((r) => r.json())
      .then((data) => setProjects(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  const fetchSocials = useCallback(() => {
    fetch("/api/socials")
      .then((r) => r.json())
      .then((data) => setSocials(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  const fetchProfile = useCallback(() => {
    fetch("/api/profile")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setProfileName(data.name || "KIDOSKIEE");
        setProfileRole(data.role ?? "AMV Editor · Web & UI Designer");
        setProfileAvatarUrl(data.avatarUrl || "/profile.png");
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/auth-check")
      .then((r) => {
        if (!r.ok) throw new Error("Auth check failed");
        return r.json();
      })
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setChecking(false);
      })
      .catch((err) => {
        console.error(err);
        setAuthenticated(false);
        setChecking(false);
      });
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    fetchProjects();
    fetchSocials();
    fetchProfile();
  }, [authenticated, fetchProjects, fetchSocials, fetchProfile]);

  const handleSaveSocial = async (id, href) => {
    setSavingSocial(id);
    await fetch("/api/socials", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, href }),
    });
    await fetchSocials();
    setSavingSocial(null);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (data.success) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  // Profile & cropper handlers
  const getCropMetrics = useCallback(
    (dims, zoom, rotation) => {
      const effW = rotation % 180 === 0 ? dims.w : dims.h;
      const effH = rotation % 180 === 0 ? dims.h : dims.w;
      const baseScale = Math.max(
        CROP_BOX_SIZE / Math.max(effW, 1),
        CROP_BOX_SIZE / Math.max(effH, 1)
      );
      const maxPanX = Math.max(0, (effW * baseScale * zoom - CROP_BOX_SIZE) / 2);
      const maxPanY = Math.max(0, (effH * baseScale * zoom - CROP_BOX_SIZE) / 2);
      return { baseScale, maxPanX, maxPanY };
    },
    [CROP_BOX_SIZE]
  );

  const clampPan = useCallback(
    (pan, dims, zoom, rotation) => {
      const { maxPanX, maxPanY } = getCropMetrics(dims, zoom, rotation);
      return {
        x: Math.max(-maxPanX, Math.min(maxPanX, pan.x)),
        y: Math.max(-maxPanY, Math.min(maxPanY, pan.y)),
      };
    },
    [getCropMetrics]
  );

  const openCropperWithObjectUrl = (objectUrl) => {
    const img = new window.Image();
    img.onload = () => {
      setCropSrc((prev) => {
        if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
        return objectUrl;
      });
      setCropDims({ w: img.naturalWidth || 1, h: img.naturalHeight || 1 });
      setCropZoom(1);
      setCropRotation(0);
      setCropPan({ x: 0, y: 0 });
      setCropOpen(true);
    };
    img.onerror = () => {
      if (objectUrl.startsWith("blob:")) URL.revokeObjectURL(objectUrl);
      alert("Gagal memuat gambar untuk di-crop.");
    };
    img.src = objectUrl;
  };

  const handleProfileAvatarSelect = (file) => {
    if (!file) return;
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      alert("Please select a valid image file (JPEG, PNG, WebP, GIF)");
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    openCropperWithObjectUrl(objectUrl);
  };

  const handleCropCurrentAvatar = async () => {
    const targetSrc = profileAvatarPreview || profileAvatarUrl;
    if (!targetSrc) return;
    try {
      const res = await fetch(targetSrc);
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      openCropperWithObjectUrl(objectUrl);
    } catch {
      alert("Tidak bisa membuka editor untuk foto ini. Pilih file baru saja ya.");
    }
  };

  const handleCloseCropper = () => {
    setCropOpen(false);
    setCropDragging(false);
    if (cropSrc && cropSrc.startsWith("blob:")) URL.revokeObjectURL(cropSrc);
    setCropSrc("");
    if (profileInputRef.current) profileInputRef.current.value = "";
  };

  const handleApplyCrop = () => {
    if (!cropSrc) return;
    setApplyingCrop(true);
    const img = new window.Image();
    img.onload = () => {
      const OUTPUT_SIZE = 512;
      const ratio = OUTPUT_SIZE / CROP_BOX_SIZE;
      const { baseScale } = getCropMetrics(cropDims, cropZoom, cropRotation);
      const drawW = cropDims.w * baseScale;
      const drawH = cropDims.h * baseScale;

      const canvas = document.createElement("canvas");
      canvas.width = OUTPUT_SIZE;
      canvas.height = OUTPUT_SIZE;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
      ctx.save();
      ctx.translate(
        OUTPUT_SIZE / 2 + cropPan.x * ratio,
        OUTPUT_SIZE / 2 + cropPan.y * ratio
      );
      ctx.scale(cropZoom * ratio, cropZoom * ratio);
      ctx.rotate((cropRotation * Math.PI) / 180);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      canvas.toBlob((blob) => {
        setApplyingCrop(false);
        if (!blob) {
          alert("Gagal memproses hasil crop.");
          return;
        }
        const croppedFile = new File([blob], "profile-cropped.png", {
          type: "image/png",
        });
        setProfileAvatarFile(croppedFile);
        if (profileAvatarPreview) URL.revokeObjectURL(profileAvatarPreview);
        setProfileAvatarPreview(URL.createObjectURL(croppedFile));
        handleCloseCropper();
      }, "image/png");
    };
    img.onerror = () => {
      setApplyingCrop(false);
      alert("Gagal merender gambar crop.");
    };
    img.src = cropSrc;
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg("");

    try {
      let nextAvatarUrl = profileAvatarUrl;
      if (profileAvatarFile) {
        const uploaded = await uploadToServer(profileAvatarFile, "profile");
        nextAvatarUrl = uploaded.url;
      }

      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profileName,
          role: profileRole,
          avatarUrl: nextAvatarUrl,
        }),
      });
      const updated = await res.json();
      if (!res.ok) throw new Error(updated.error || "Failed to update profile");

      setProfileAvatarUrl(updated.avatarUrl);
      setProfileAvatarFile(null);
      if (profileAvatarPreview) URL.revokeObjectURL(profileAvatarPreview);
      setProfileAvatarPreview("");
      if (profileInputRef.current) profileInputRef.current.value = "";
      setProfileMsg("Profil & nama berhasil disimpan!");
      setTimeout(() => setProfileMsg(""), 4000);
    } catch (err) {
      alert("Gagal update profil: " + err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  // Cover image handlers
  const handleCoverSelect = (file) => {
    if (!file) return;
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      alert("Please select a valid image file (JPEG, PNG, WebP, GIF)");
      return;
    }
    setCoverFile(file);
    setUploadError("");
    if (coverPreview) URL.revokeObjectURL(coverPreview);
    const url = URL.createObjectURL(file);
    setCoverPreview(url);
  };

  const clearCover = () => {
    setCoverFile(null);
    if (coverPreview) URL.revokeObjectURL(coverPreview);
    setCoverPreview("");
    if (coverInputRef.current) coverInputRef.current.value = "";
  };

  // Video handlers (client-side preview only)
  const handleLocalVideoSelect = (file) => {
    if (!file) return;
    const validTypes = [
      "video/mp4",
      "video/webm",
      "video/quicktime",
      "video/x-msvideo",
      "video/x-matroska",
    ];
    if (!validTypes.includes(file.type)) {
      alert("Please select a valid video file (MP4, WebM, MOV, AVI, MKV)");
      return;
    }
    setLocalVideoFile(file);
    if (localVideoPreview) URL.revokeObjectURL(localVideoPreview);
    const url = URL.createObjectURL(file);
    setLocalVideoPreview(url);
  };

  const clearLocalVideo = () => {
    setLocalVideoFile(null);
    if (localVideoPreview) URL.revokeObjectURL(localVideoPreview);
    setLocalVideoPreview("");
    if (localVideoInputRef.current) localVideoInputRef.current.value = "";
  };

  const extractThumbnail = () => {
    const video = document.getElementById("video-preview-player");
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], "extracted-cover.png", { type: "image/png" });
      handleCoverSelect(file);
    }, "image/png");
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!coverFile) {
      alert("Pilih gambar sampul (1:1) dulu atau extract frame dari video.");
      return;
    }

    const MAX_SIZE = 100 * 1024 * 1024;
    if (coverFile.size > MAX_SIZE) {
      alert(
        `File too large! Maximum size is 100MB.\nYour file is ${(
          coverFile.size /
          (1024 * 1024)
        ).toFixed(1)}MB.`
      );
      return;
    }

    setUploading(true);
    setUploadError("");
    setUploadProgress("Uploading cover image...");

    try {
      const uploadData = await uploadToServer(coverFile);
      setUploadProgress("Saving project...");

      const projectRes = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          category: category.trim() || "AMV",
          price: price ? parseInt(price, 10) : 0,
          isShowcase:
            (!price || parseInt(price, 10) <= 0) &&
            category.trim().toLowerCase() !== "amv",
          orderInfo,
          description: description || "",
          type: "image",
          url: uploadData.url,
          thumbnailUrl: uploadData.url,
          tiktokUrl: tiktokUrl || undefined,
          igUrl: igUrl || undefined,
        }),
      });

      const saved = await projectRes.json().catch(() => ({}));
      if (!projectRes.ok) {
        throw new Error(saved.error || `Failed to save project (${projectRes.status})`);
      }

      setSuccessMsg("Project uploaded & published!");
      setTitle("");
      setCategory("AMV");
      setPrice("");
      setOrderInfo("");
      setDescription("");
      setTiktokUrl("");
      setIgUrl("");
      clearCover();
      clearLocalVideo();
      fetchProjects();
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err) {
      setUploadError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      setUploadProgress("");
    }
  };

  const handleDelete = async (id) => {
    await fetch(`/api/videos?id=${id}`, { method: "DELETE" });
    setDeleteConfirm(null);
    fetchProjects();
  };

  const handleEditCoverUpload = async (file) => {
    if (!file) return;
    setUploadingEditCover(true);
    try {
      const uploaded = await uploadToServer(file);
      setEditData((d) => ({
        ...d,
        url: uploaded.url,
        thumbnailUrl: uploaded.url,
      }));
    } catch (err) {
      alert("Gagal upload sampul baru: " + err.message);
    } finally {
      setUploadingEditCover(false);
    }
  };

  const handleEdit = async (id) => {
    await fetch("/api/videos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...editData }),
    });
    setEditingId(null);
    fetchProjects();
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-mograph-theme flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent-primary rounded-full animate-spin border-t-transparent" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-mograph-theme text-white p-6 relative overflow-hidden flex items-center justify-center">
        <FloatingOrbs />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full mx-auto glass rounded-3xl p-10 shadow-2xl relative z-10 bg-black/40 border border-white/10"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <Lock className="w-8 h-8 text-accent-primary" />
            </div>
          </div>
          <h1
            className="text-3xl font-black gradient-text text-center mb-2"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Admin Dashboard
          </h1>
          <p className="text-slate-400 font-medium text-sm text-center mb-8">
            Manage your cinematic portfolio
          </p>
          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Access Code"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-accent-primary text-center tracking-widest shadow-sm"
            />
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            <button type="submit" className="btn-mograph w-full cursor-pointer">
              Authenticate
            </button>
            <div className="text-center mt-4">
              <Link
                href="/"
                className="text-sm text-slate-400 hover:text-accent-primary transition-colors"
              >
                Return to public site
              </Link>
            </div>
          </form>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-mograph-theme relative text-white pb-20">
      <FloatingOrbs />
      <nav className="border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-white">
              Admin<span className="text-accent-primary">Dashboard</span>
            </span>
            <span className="px-2 py-1 bg-green-500/10 text-green-400 text-[10px] rounded-full border border-green-500/20 font-bold uppercase tracking-wider">
              Online
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-slate-300 hover:text-accent-primary font-medium transition-colors"
            >
              View Site
            </Link>
            <button
              onClick={async () => {
                await fetch("/api/auth", { method: "DELETE" });
                window.location.reload();
              }}
              className="flex items-center gap-2 text-sm text-red-400 hover:text-red-500 font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Disconnect
            </button>
          </div>
        </div>
      </nav>

      {/* Tabs */}
      <div className="container mx-auto px-6 pt-8 relative z-10">
        <div className="flex flex-wrap gap-2 mb-8 max-w-4xl mx-auto">
          {[
            { id: "upload", icon: Upload, label: "Upload & Profil" },
            {
              id: "projects",
              icon: LayoutGrid,
              label: `My Projects (${projects.length})`,
            },
            { id: "socials", icon: Link2, label: "Social Links" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all relative cursor-pointer ${
                tab === t.id
                  ? "bg-accent-primary text-white shadow-lg shadow-accent-primary/20"
                  : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* UPLOAD & PROFILE TAB */}
          {tab === "upload" && (
            <>
              {/* Profile & Nama Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 rounded-3xl glass bg-black/40 border border-white/10 shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-5">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                    <User className="w-6 h-6 text-accent-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      Ganti Foto Profil &amp; Nama
                    </h2>
                    <p className="text-slate-400 text-sm">
                      Tampil di Navbar atas dan kartu Contact
                    </p>
                  </div>
                </div>

                {profileMsg && (
                  <div className="mb-5 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3 text-green-400 font-medium text-sm">
                    <CheckCircle className="w-5 h-5" />
                    {profileMsg}
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="relative shrink-0">
                      <img
                        src={profileAvatarPreview || profileAvatarUrl}
                        alt={profileName}
                        className="w-20 h-20 rounded-full object-cover border-2 border-white/20 bg-black/40"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-300">
                        Foto Profil (disarankan 1:1)
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => profileInputRef.current?.click()}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white cursor-pointer transition-colors"
                        >
                          <ImagePlus className="w-4 h-4 text-accent-primary" />
                          <span>Pilih Foto Baru</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCropCurrentAvatar}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 cursor-pointer transition-colors"
                        >
                          <Crop className="w-3.5 h-3.5 text-slate-300" />
                          <span>Crop / Atur</span>
                        </button>
                        {profileAvatarFile && (
                          <span className="text-xs text-emerald-400 font-medium truncate max-w-[200px]">
                            Siap disimpan ({profileAvatarFile.name})
                          </span>
                        )}
                      </div>
                      <input
                        ref={profileInputRef}
                        type="file"
                        accept="image/jpeg, image/png, image/webp, image/gif"
                        onChange={(e) =>
                          handleProfileAvatarSelect(e.target.files?.[0])
                        }
                        className="hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Nama Tampilan
                      </label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm"
                        placeholder="KIDOSKIEE"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Subtitle / Role
                      </label>
                      <input
                        type="text"
                        value={profileRole}
                        onChange={(e) => setProfileRole(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm"
                        placeholder="AMV Editor · Web & UI Designer"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="btn-mograph inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {savingProfile ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Menyimpan Profil...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        Simpan Profil
                      </>
                    )}
                  </button>
                </form>
              </motion.div>

              {/* Upload New Project Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 rounded-3xl glass bg-black/40 border border-white/10 shadow-2xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-white/10 pb-6 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                      <Film className="w-6 h-6 text-accent-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        Upload New Project
                      </h2>
                      <p className="text-slate-400 text-sm">
                        Sampul flipcard pakai rasio 1:1 — atau extract frame
                        dari video
                      </p>
                    </div>
                  </div>

                  {/* Cover Source Toggle */}
                  <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 shrink-0">
                    <button
                      type="button"
                      onClick={() => setCoverSource("direct")}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        coverSource === "direct"
                          ? "bg-accent-primary text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      DIRECT IMAGE
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoverSource("video")}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        coverSource === "video"
                          ? "bg-accent-primary text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      CUT FROM VIDEO
                    </button>
                  </div>
                </div>

                {successMsg && (
                  <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3 text-green-400 font-medium">
                    <CheckCircle className="w-5 h-5" />
                    {successMsg}
                  </div>
                )}

                {uploadError && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/25 rounded-xl text-red-400 text-sm font-medium">
                    Upload gagal: {uploadError}
                  </div>
                )}

                <form onSubmit={handleUpload} className="space-y-6">
                  {/* 1. SOURCE SELECTORS */}
                  {coverSource === "direct" ? (
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Upload Cover Image (1:1)
                      </label>
                      {!coverFile ? (
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragOver(true);
                          }}
                          onDragLeave={() => setDragOver(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setDragOver(false);
                            handleCoverSelect(e.dataTransfer.files[0]);
                          }}
                          onClick={() => coverInputRef.current?.click()}
                          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
                            dragOver
                              ? "border-accent-primary bg-white/10"
                              : "border-white/10 hover:border-accent-primary bg-white/5"
                          }`}
                        >
                          <Upload className="w-10 h-10 mx-auto mb-4 text-slate-500" />
                          <p className="text-white font-semibold">
                            Drag &amp; drop your cover image here
                          </p>
                          <p className="text-slate-400 text-sm mt-1">
                            or click to browse files
                          </p>
                          <p className="text-slate-500 text-xs mt-3 font-medium">
                            JPEG, PNG, WebP supported (disarankan 1:1)
                          </p>
                          <input
                            ref={coverInputRef}
                            type="file"
                            accept="image/jpeg, image/png, image/webp, image/gif"
                            onChange={(e) =>
                              handleCoverSelect(e.target.files[0])
                            }
                            className="hidden"
                          />
                        </div>
                      ) : (
                        <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-sm max-w-[260px]">
                          <div className="relative aspect-square bg-black/20 flex items-center justify-center overflow-hidden">
                            <img
                              src={coverPreview}
                              className="w-full h-full object-contain"
                              alt="Preview"
                            />
                            <button
                              type="button"
                              onClick={clearCover}
                              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 shadow-md border border-white/10 flex items-center justify-center text-white hover:bg-red-500 transition-colors cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="px-4 py-3 flex items-center justify-between border-t border-white/10 bg-white/5">
                            <div className="flex items-center gap-3 overflow-hidden">
                              <Film className="w-4 h-4 text-accent-primary shrink-0" />
                              <span className="text-sm text-slate-300 font-medium truncate">
                                {coverFile.name}
                              </span>
                              <span className="text-xs text-slate-500 shrink-0 font-medium">
                                {(coverFile.size / (1024 * 1024)).toFixed(1)} MB
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Video Extraction Input */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-2">
                          Step 1: Load Video (Processed client-side only)
                        </label>
                        {!localVideoFile ? (
                          <div
                            onDragOver={(e) => {
                              e.preventDefault();
                              setVideoDragOver(true);
                            }}
                            onDragLeave={() => setVideoDragOver(false)}
                            onDrop={(e) => {
                              e.preventDefault();
                              setVideoDragOver(false);
                              handleLocalVideoSelect(e.dataTransfer.files[0]);
                            }}
                            onClick={() => localVideoInputRef.current?.click()}
                            className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
                              videoDragOver
                                ? "border-accent-primary bg-white/10"
                                : "border-white/10 hover:border-accent-primary bg-white/5"
                            }`}
                          >
                            <Upload className="w-10 h-10 mx-auto mb-4 text-slate-500" />
                            <p className="text-white font-semibold">
                              Drag &amp; drop video file here
                            </p>
                            <p className="text-slate-400 text-sm mt-1">
                              or click to browse files
                            </p>
                            <p className="text-slate-500 text-xs mt-3 font-medium">
                              MP4, WebM, MOV supported (processed locally)
                            </p>
                            <input
                              ref={localVideoInputRef}
                              type="file"
                              accept="video/*"
                              onChange={(e) =>
                                handleLocalVideoSelect(e.target.files[0])
                              }
                              className="hidden"
                            />
                          </div>
                        ) : (
                          <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-sm">
                            <div className="relative aspect-video bg-black/20 flex items-center justify-center overflow-hidden">
                              <video
                                id="video-preview-player"
                                src={localVideoPreview}
                                className="w-full h-full object-contain"
                                controls
                                muted
                              />
                              <button
                                type="button"
                                onClick={clearLocalVideo}
                                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 shadow-md border border-white/10 flex items-center justify-center text-white hover:bg-red-500 transition-colors cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="px-4 py-3 flex items-center justify-between border-t border-white/10 bg-white/5">
                              <div className="flex items-center gap-3 overflow-hidden">
                                <Film className="w-4 h-4 text-accent-primary shrink-0" />
                                <span className="text-sm text-slate-300 font-medium truncate">
                                  {localVideoFile.name}
                                </span>
                                <span className="text-xs text-slate-500 shrink-0 font-medium">
                                  {(
                                    localVideoFile.size /
                                    (1024 * 1024)
                                  ).toFixed(1)}{" "}
                                  MB
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={extractThumbnail}
                                className="shrink-0 text-xs font-bold bg-accent-primary hover:bg-accent-secondary text-white px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md shadow-accent-primary/15 border border-white/5"
                              >
                                Extract Frame as Cover
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Step 2: Extracted Cover Preview */}
                      {coverFile && (
                        <div>
                          <label className="block text-sm font-semibold text-slate-300 mb-2">
                            Step 2: Extracted Cover Image Preview
                          </label>
                          <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-sm max-w-[260px]">
                            <div className="relative aspect-square bg-black/20 flex items-center justify-center overflow-hidden">
                              <img
                                src={coverPreview}
                                className="w-full h-full object-contain"
                                alt="Extracted Preview"
                              />
                              <button
                                type="button"
                                onClick={clearCover}
                                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 shadow-md border border-white/10 flex items-center justify-center text-white hover:bg-red-500 transition-colors cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="px-4 py-3 bg-white/5 border-t border-white/10 flex justify-between items-center">
                              <span className="text-xs text-green-400 font-bold flex items-center gap-1.5">
                                <CheckCircle className="w-3.5 h-3.5" />{" "}
                                Extracted successfully
                              </span>
                              <span className="text-[10px] text-slate-400 font-semibold">
                                {coverFile.name}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 2. METADATA INPUTS */}
                  <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Judul
                      </label>
                      <input
                        required
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm"
                        placeholder="Project Title"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Kategori Project
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PROJECT_CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setCategory(cat)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                              category === cat
                                ? "bg-accent-primary text-white border-accent-primary shadow-sm"
                                : "bg-black/40 text-slate-300 border-white/10 hover:border-white/25"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Harga (IDR) — kosongkan atau 0 untuk Free / Showcase
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm"
                        placeholder="e.g. 25000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                        <svg
                          className="w-4 h-4 text-slate-400"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                        </svg>
                        Link TikTok (opsional)
                      </label>
                      <input
                        type="url"
                        value={tiktokUrl}
                        onChange={(e) => setTiktokUrl(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm"
                        placeholder="https://tiktok.com/@kidoobileks/video/..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                        <svg
                          className="w-4 h-4 text-slate-400"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                        Link Instagram (opsional)
                      </label>
                      <input
                        type="url"
                        value={igUrl}
                        onChange={(e) => setIgUrl(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm"
                        placeholder="https://instagram.com/p/..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Cara Beli / Cara Order (opsional)
                      </label>
                      <textarea
                        data-lenis-prevent="true"
                        rows="3"
                        value={orderInfo}
                        onChange={(e) => setOrderInfo(e.target.value)}
                        onInput={handleAutoResize}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary resize-none overflow-hidden shadow-sm font-medium break-all whitespace-pre-wrap"
                        placeholder={
                          "Contoh:\n1. Chat Discord kidoskiee\n2. TF Dana/Gopay\n3. Kirim bukti TF"
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Description / Isi Project File (opsional)
                      </label>
                      <textarea
                        data-lenis-prevent="true"
                        rows="5"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        onInput={handleAutoResize}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary resize-none overflow-hidden shadow-sm font-medium break-all whitespace-pre-wrap"
                        placeholder={
                          "Contoh:\n✅ .aep Project File\n✅ Color Correction (CC) Settings\n✅ SFX & Overlays\n✅ Font pack\n\nSoftware: After Effects 2021\nPlugins: Sapphire, BCC, DeepGlow"
                        }
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={uploading || !coverFile}
                    className="btn-mograph w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {uploadProgress}
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5" />
                        Upload &amp; Publish
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </>
          )}

          {/* PROJECTS TAB */}
          {tab === "projects" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {projects.length === 0 ? (
                <div className="p-12 rounded-3xl text-center text-slate-400 font-semibold border border-white/10 bg-black/40 backdrop-blur-md">
                  No projects yet.
                </div>
              ) : (
                projects.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm border border-white/10 bg-black/40 backdrop-blur-md"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-zinc-950 shrink-0 border border-white/10">
                      <img
                        src={
                          editingId === p.id
                            ? editData.thumbnailUrl ||
                              editData.url ||
                              p.thumbnailUrl ||
                              p.url
                            : p.thumbnailUrl || p.url
                        }
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0 w-full">
                      {editingId === p.id ? (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1.5">
                              Ganti Sampul / Cover (1:1)
                            </label>
                            <div className="flex flex-wrap items-center gap-2">
                              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white cursor-pointer transition-colors">
                                {uploadingEditCover ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-accent-primary" />
                                ) : (
                                  <ImagePlus className="w-3.5 h-3.5 text-accent-primary" />
                                )}
                                <span>
                                  {uploadingEditCover
                                    ? "Mengunggah..."
                                    : "Pilih Sampul Baru"}
                                </span>
                                <input
                                  type="file"
                                  accept="image/jpeg, image/png, image/webp, image/gif"
                                  disabled={uploadingEditCover}
                                  onChange={(e) =>
                                    handleEditCoverUpload(e.target.files?.[0])
                                  }
                                  className="hidden"
                                />
                              </label>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Judul
                            </label>
                            <input
                              value={editData.title}
                              onChange={(e) =>
                                setEditData((d) => ({
                                  ...d,
                                  title: e.target.value,
                                }))
                              }
                              className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Kategori
                            </label>
                            <div className="flex flex-wrap gap-1.5">
                              {PROJECT_CATEGORIES.map((cat) => (
                                <button
                                  key={cat}
                                  type="button"
                                  onClick={() =>
                                    setEditData((d) => ({
                                      ...d,
                                      category: cat,
                                    }))
                                  }
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                                    (editData.category || "AMV") === cat
                                      ? "bg-accent-primary text-white border-accent-primary"
                                      : "bg-black/60 text-slate-300 border-white/10 hover:border-white/25"
                                  }`}
                                >
                                  {cat}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Harga (IDR) — 0 untuk Free / Showcase
                            </label>
                            <input
                              type="number"
                              min="0"
                              value={editData.price || ""}
                              onChange={(e) =>
                                setEditData((d) => ({
                                  ...d,
                                  price: e.target.value
                                    ? parseInt(e.target.value, 10)
                                    : 0,
                                }))
                              }
                              className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white"
                              placeholder="e.g. 25000"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              TikTok Link
                            </label>
                            <input
                              type="url"
                              value={editData.tiktokUrl}
                              onChange={(e) =>
                                setEditData((d) => ({
                                  ...d,
                                  tiktokUrl: e.target.value,
                                }))
                              }
                              className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white"
                              placeholder="TikTok Link"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Instagram Link
                            </label>
                            <input
                              type="url"
                              value={editData.igUrl}
                              onChange={(e) =>
                                setEditData((d) => ({
                                  ...d,
                                  igUrl: e.target.value,
                                }))
                              }
                              className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white"
                              placeholder="Instagram Link"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Cara Beli / Cara Order
                            </label>
                            <textarea
                              data-lenis-prevent="true"
                              rows="3"
                              value={editData.orderInfo || ""}
                              onChange={(e) =>
                                setEditData((d) => ({
                                  ...d,
                                  orderInfo: e.target.value,
                                }))
                              }
                              onInput={handleAutoResize}
                              className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white resize-none overflow-hidden break-all whitespace-pre-wrap"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-400 mb-1">
                              Description / Isi Project File
                            </label>
                            <textarea
                              data-lenis-prevent="true"
                              rows="5"
                              value={editData.description}
                              onChange={(e) =>
                                setEditData((d) => ({
                                  ...d,
                                  description: e.target.value,
                                }))
                              }
                              onInput={handleAutoResize}
                              className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white resize-none overflow-hidden break-all whitespace-pre-wrap"
                            />
                          </div>
                          <div className="flex gap-2 pt-1">
                            <button
                              onClick={() => handleEdit(p.id)}
                              disabled={uploadingEditCover}
                              className="px-4 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-lg text-xs font-semibold shadow-md cursor-pointer transition-all disabled:opacity-50"
                            >
                              Save Changes
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 rounded-lg text-xs font-medium cursor-pointer transition-all"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-2 mb-1.5">
                            <h3 className="font-bold text-white truncate text-base">
                              {p.title}
                            </h3>
                            <span className="px-2 py-0.5 text-[9px] rounded-md font-bold uppercase tracking-wider bg-white/5 text-slate-300 border border-white/10">
                              {p.category}
                            </span>
                          </div>
                          <p className="text-sm text-slate-400 line-clamp-2 font-medium mb-2 leading-relaxed">
                            {p.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {p.tiktokUrl && (
                              <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded">
                                TikTok
                              </span>
                            )}
                            {p.igUrl && (
                              <span className="text-[10px] bg-pink-500/10 text-pink-400 border border-pink-500/20 px-2 py-0.5 rounded">
                                Instagram
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 font-medium">
                            {p.type} •{" "}
                            {p.createdAt
                              ? new Date(p.createdAt).toLocaleDateString()
                              : "—"}
                          </p>
                        </>
                      )}
                    </div>
                    {editingId !== p.id && (
                      <div className="flex gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => {
                            setEditingId(p.id);
                            setEditData({
                              title: p.title,
                              category: p.category || "AMV",
                              price: p.price || 0,
                              orderInfo: p.orderInfo || "",
                              description: p.description || "",
                              tiktokUrl: p.tiktokUrl || "",
                              igUrl: p.igUrl || "",
                              url: p.url,
                              thumbnailUrl: p.thumbnailUrl || p.url,
                            });
                          }}
                          className="p-2 bg-white/5 border border-white/10 shadow-sm hover:border-white/20 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 className="w-4 h-4 text-slate-300" />
                        </button>
                        {deleteConfirm === p.id ? (
                          <div className="flex gap-1 bg-red-950/20 p-1 rounded-lg border border-red-500/20">
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-md text-xs font-bold cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(null)}
                              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-md text-xs font-medium border border-white/10 cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(p.id)}
                            className="p-2 bg-white/5 border border-white/10 shadow-sm hover:border-red-500/30 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </motion.div>
          )}

          {/* SOCIALS TAB */}
          {tab === "socials" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 rounded-3xl glass bg-black/40 border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <Link2 className="w-6 h-6 text-accent-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Social Links
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Update your social media URLs
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                {socials.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/2 hover:bg-white/5 transition-all"
                  >
                    <div className="w-10 h-10 bg-black/30 rounded-xl flex items-center justify-center border border-white/10 shadow-sm flex-shrink-0">
                      <span className="text-xs font-black text-slate-300 uppercase tracking-wider">
                        {s.label.slice(0, 2)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">
                        {s.label}
                      </p>
                      <input
                        type="url"
                        defaultValue={s.href}
                        onBlur={(e) => {
                          if (e.target.value !== s.href)
                            handleSaveSocial(s.id, e.target.value);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.target.blur();
                          }
                        }}
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-primary shadow-sm font-medium"
                        placeholder="https://..."
                      />
                    </div>
                    {savingSocial === s.id && (
                      <Loader2 className="w-4 h-4 text-accent-primary animate-spin flex-shrink-0" />
                    )}
                    {savingSocial !== s.id && (
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 opacity-50" />
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-6 text-center font-medium">
                Changes auto-save when you click away or press Enter
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Discord-Style "Edit Image" Profile Cropper Modal */}
      {cropOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={handleCloseCropper}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-[440px] rounded-2xl bg-[#1a1b1e] border border-white/10 shadow-2xl overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3">
              <h3 className="text-lg font-bold tracking-tight text-white">
                Edit Image
              </h3>
              <button
                type="button"
                onClick={handleCloseCropper}
                aria-label="Close cropper"
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Crop Viewport */}
            <div className="px-5">
              <div className="rounded-xl bg-[#111214] p-4 sm:p-5 flex flex-col items-center justify-center">
                <div
                  style={{ width: CROP_BOX_SIZE, height: CROP_BOX_SIZE }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setCropDragging(true);
                    cropDragStartRef.current = {
                      x: e.clientX,
                      y: e.clientY,
                      panX: cropPan.x,
                      panY: cropPan.y,
                    };
                  }}
                  onPointerMove={(e) => {
                    if (!cropDragging) return;
                    const dx = e.clientX - cropDragStartRef.current.x;
                    const dy = e.clientY - cropDragStartRef.current.y;
                    setCropPan(
                      clampPan(
                        {
                          x: cropDragStartRef.current.panX + dx,
                          y: cropDragStartRef.current.panY + dy,
                        },
                        cropDims,
                        cropZoom,
                        cropRotation
                      )
                    );
                  }}
                  onPointerUp={() => setCropDragging(false)}
                  onPointerCancel={() => setCropDragging(false)}
                  onWheel={(e) => {
                    e.preventDefault();
                    const nextZoom = Math.max(
                      1,
                      Math.min(3, cropZoom - e.deltaY * 0.0015)
                    );
                    setCropZoom(nextZoom);
                    setCropPan((prev) =>
                      clampPan(prev, cropDims, nextZoom, cropRotation)
                    );
                  }}
                  className={`relative overflow-hidden select-none touch-none bg-[#7b7d85] ${
                    cropDragging ? "cursor-grabbing" : "cursor-grab"
                  }`}
                >
                  {(() => {
                    const { baseScale } = getCropMetrics(
                      cropDims,
                      cropZoom,
                      cropRotation
                    );
                    return (
                      <img
                        src={cropSrc}
                        alt="Crop preview"
                        draggable={false}
                        style={{
                          width: `${cropDims.w * baseScale}px`,
                          height: `${cropDims.h * baseScale}px`,
                          maxWidth: "none",
                          maxHeight: "none",
                          transform: `translate(-50%, -50%) translate(${cropPan.x}px, ${cropPan.y}px) scale(${cropZoom}) rotate(${cropRotation}deg)`,
                        }}
                        className="absolute left-1/2 top-1/2 pointer-events-none select-none"
                      />
                    );
                  })()}

                  {/* Circular Discord-style Mask Ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border-[2.5px] border-white shadow-[0_0_0_9999px_rgba(32,34,37,0.62)]"
                  />
                </div>
              </div>

              {/* Zoom Slider + Rotate Control */}
              <div className="mt-4 flex items-center gap-3 px-1">
                <ImageIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.01"
                  value={cropZoom}
                  onChange={(e) => {
                    const nextZoom = parseFloat(e.target.value);
                    setCropZoom(nextZoom);
                    setCropPan((prev) =>
                      clampPan(prev, cropDims, nextZoom, cropRotation)
                    );
                  }}
                  aria-label="Zoom avatar"
                  className="flex-1 h-1.5 rounded-full accent-[#5865f2] cursor-pointer"
                />
                <ImageIcon className="w-5 h-5 text-slate-200 shrink-0" />
                <button
                  type="button"
                  onClick={() => {
                    const nextRot = (cropRotation + 90) % 360;
                    setCropRotation(nextRot);
                    setCropPan((prev) =>
                      clampPan(prev, cropDims, cropZoom, nextRot)
                    );
                  }}
                  title="Rotate 90°"
                  aria-label="Rotate image 90 degrees"
                  className="ml-1 w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] text-slate-500 text-center mt-2">
                Geser gambar untuk atur posisi · Scroll atau geser slider untuk zoom
              </p>
            </div>

            {/* Footer Actions */}
            <div className="mt-5 px-5 py-4 bg-[#141518] border-t border-white/5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setCropZoom(1);
                  setCropRotation(0);
                  setCropPan({ x: 0, y: 0 });
                }}
                className="text-xs font-semibold text-[#6b8afd] hover:underline cursor-pointer"
              >
                Reset
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCloseCropper}
                  className="px-4 py-2 rounded-lg bg-[#2b2d31] hover:bg-[#35373c] text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={applyingCrop}
                  onClick={handleApplyCrop}
                  className="px-5 py-2 rounded-lg bg-[#5865f2] hover:bg-[#4752c4] text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {applyingCrop ? "Applying..." : "Apply"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}
