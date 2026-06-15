"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Lock, Upload, LogOut, CheckCircle, Trash2, Edit3, MessageSquare, LayoutGrid, Mail, Clock, Film, Loader2, X, Link2 } from "lucide-react";
import FloatingOrbs from "@/components/FloatingOrbs";
import Link from "next/link";
import { uploadFile } from "@/app/actions/upload";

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

  // Upload form
  const [coverSource, setCoverSource] = useState("direct"); // 'direct' or 'video'
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AMV");
  const [price, setPrice] = useState("");
  const [orderInfo, setOrderInfo] = useState("");
  const [description, setDescription] = useState("");
  const [tiktokUrl, setTiktokUrl] = useState("");
  const [igUrl, setIgUrl] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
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

  // Projects list
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Messages
  const [messages, setMessages] = useState([]);

  // Socials
  const [socials, setSocials] = useState([]);
  const [savingSocial, setSavingSocial] = useState(null);

  useEffect(() => {
    fetch("/api/auth-check")
      .then(r => {
        if (!r.ok) throw new Error("Auth check failed");
        return r.json();
      })
      .then(d => { 
        setAuthenticated(d.authenticated); 
        setChecking(false); 
      })
      .catch(err => {
        console.error(err);
        setAuthenticated(false);
        setChecking(false);
      });
  }, []);

  useEffect(() => {
    if (authenticated) { fetchProjects(); fetchMessages(); fetchSocials(); }
  }, [authenticated]);

  const fetchProjects = () => fetch("/api/videos").then(r => r.json()).then(setProjects);
  const fetchMessages = () => fetch("/api/messages").then(r => r.json()).then(setMessages);
  const fetchSocials = () => fetch("/api/socials").then(r => r.json()).then(setSocials);

  const handleSaveSocial = async (id, href) => {
    setSavingSocial(id);
    await fetch("/api/socials", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, href }) });
    await fetchSocials();
    setSavingSocial(null);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const data = await res.json();
    if (data.success) { setAuthenticated(true); setError(""); } else { setError("Invalid credentials"); }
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
    const validTypes = ["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo", "video/x-matroska"];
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
      const file = new File([blob], "extracted-cover.png", { type: "image/png" });
      handleCoverSelect(file);
    }, "image/png");
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!coverFile) { alert("Please select a cover image or extract a cover from a video"); return; }

    // Client-side size check (100MB max)
    const MAX_SIZE = 100 * 1024 * 1024;
    if (coverFile.size > MAX_SIZE) {
      alert(`File too large! Maximum size is 100MB.\nYour file is ${(coverFile.size / (1024 * 1024)).toFixed(1)}MB.`);
      return;
    }

    setUploading(true);
    setUploadProgress("Uploading cover image...");

    try {
      const formData = new FormData();
      formData.append("file", coverFile);

      const uploadData = await uploadFile(formData);
      if (uploadData.error) throw new Error(uploadData.error);

      setUploadProgress("Saving project...");

      // Save project info (type is set to image since only thumbnail/cover image is saved/rendered)
      const projectRes = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category: "AMV",
          price: price ? parseInt(price, 10) : 0,
          orderInfo,
          description,
          type: "image",
          url: uploadData.url,
          thumbnailUrl: uploadData.url,
          tiktokUrl: tiktokUrl || undefined,
          igUrl: igUrl || undefined
        })
      });

      if (projectRes.ok) {
        setSuccessMsg("Project uploaded & published!");
        setTitle(""); 
        setPrice("");
        setOrderInfo("");
        setDescription(""); 
        setTiktokUrl(""); 
        setIgUrl(""); 
        clearCover(); 
        clearLocalVideo();
        fetchProjects();
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch (err) {
      alert("Upload failed: " + err.message);
    } finally {
      setUploading(false);
      setUploadProgress("");
    }
  };

  const handleDelete = async (id) => {
    await fetch(`/api/videos?id=${id}`, { method: "DELETE" });
    setDeleteConfirm(null); fetchProjects();
  };

  const handleEdit = async (id) => {
    await fetch("/api/videos", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...editData }) });
    setEditingId(null); fetchProjects();
  };

  const handleDeleteMsg = async (id) => {
    await fetch(`/api/messages?id=${id}`, { method: "DELETE" }); fetchMessages();
  };

  const handleMarkRead = async (id) => {
    await fetch("/api/messages", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); fetchMessages();
  };

  const unreadCount = messages.filter(m => !m.read).length;

  if (checking) return <div className="min-h-screen bg-mograph-theme flex items-center justify-center"><div className="w-8 h-8 border-2 border-accent-primary rounded-full animate-spin border-t-transparent" /></div>;

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-mograph-theme text-white p-6 relative overflow-hidden flex items-center justify-center">
        <FloatingOrbs />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full mx-auto glass rounded-3xl p-10 shadow-2xl relative z-10 bg-black/40 border border-white/10">
          <div className="flex justify-center mb-6"><div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10"><Lock className="w-8 h-8 text-accent-primary" /></div></div>
          <h1 className="text-3xl font-black gradient-text text-center mb-2" style={{ fontFamily: "var(--font-outfit)" }}>Admin Dashboard</h1>
          <p className="text-slate-400 font-medium text-sm text-center mb-8">Manage your cinematic portfolio</p>
          <form onSubmit={handleLogin} className="space-y-6">
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter Access Code" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-accent-primary text-center tracking-widest shadow-sm" />
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            <button type="submit" className="btn-mograph w-full cursor-pointer">Authenticate</button>
            <div className="text-center mt-4"><Link href="/" className="text-sm text-slate-400 hover:text-accent-primary transition-colors">Return to public site</Link></div>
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
            <span className="text-xl font-bold text-white">Admin<span className="text-accent-primary">Dashboard</span></span>
            <span className="px-2 py-1 bg-green-500/10 text-green-400 text-[10px] rounded-full border border-green-500/20 font-bold uppercase tracking-wider">Online</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm text-slate-300 hover:text-accent-primary font-medium transition-colors">View Site</Link>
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
        <div className="flex gap-2 mb-8 max-w-4xl mx-auto">
          {[
            { id: "upload", icon: Upload, label: "Upload Work" },
            { id: "projects", icon: LayoutGrid, label: `My Projects (${projects.length})` }
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all relative cursor-pointer ${tab === t.id ? "bg-accent-primary text-white shadow-lg shadow-accent-primary/20" : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/10"}`}>
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          {/* UPLOAD TAB */}
          {tab === "upload" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl glass bg-black/40 border border-white/10 shadow-2xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-white/10 pb-6 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10"><Film className="w-6 h-6 text-accent-primary" /></div>
                  <div><h2 className="text-2xl font-bold text-white">Upload New Project</h2><p className="text-slate-400 text-sm">Upload cover image only — video is processed locally</p></div>
                </div>
                
                {/* Cover Source Toggle */}
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 shrink-0">
                  <button type="button" onClick={() => setCoverSource("direct")} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${coverSource === "direct" ? "bg-accent-primary text-white shadow-sm" : "text-slate-400 hover:text-white"}`}>DIRECT IMAGE</button>
                  <button type="button" onClick={() => setCoverSource("video")} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${coverSource === "video" ? "bg-accent-primary text-white shadow-sm" : "text-slate-400 hover:text-white"}`}>CUT FROM VIDEO</button>
                </div>
              </div>

              {successMsg && <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3 text-green-400 font-medium"><CheckCircle className="w-5 h-5" />{successMsg}</div>}

              <form onSubmit={handleUpload} className="space-y-6">
                
                {/* 1. SOURCE SELECTORS */}
                {coverSource === "direct" ? (
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Upload Cover Image</label>
                    {!coverFile ? (
                      <div
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleCoverSelect(e.dataTransfer.files[0]); }}
                        onClick={() => coverInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${dragOver ? "border-accent-primary bg-white/10" : "border-white/10 hover:border-accent-primary bg-white/5"}`}
                      >
                        <Upload className="w-10 h-10 mx-auto mb-4 text-slate-500" />
                        <p className="text-white font-semibold">Drag & drop your cover image here</p>
                        <p className="text-slate-400 text-sm mt-1">or click to browse files</p>
                        <p className="text-slate-500 text-xs mt-3 font-medium">JPEG, PNG, WebP supported</p>
                        <input
                          ref={coverInputRef}
                          type="file"
                          accept="image/jpeg, image/png, image/webp"
                          onChange={(e) => handleCoverSelect(e.target.files[0])}
                          className="hidden"
                        />
                      </div>
                    ) : (
                      <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-sm max-w-md">
                        <div className="relative aspect-video bg-black/20 flex items-center justify-center overflow-hidden">
                          <img src={coverPreview} className="w-full h-full object-contain" alt="Preview" />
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
                            <span className="text-sm text-slate-300 font-medium truncate">{coverFile.name}</span>
                            <span className="text-xs text-slate-500 shrink-0 font-medium">{(coverFile.size / (1024 * 1024)).toFixed(1)} MB</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Video Extraction Input */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">Step 1: Load Video (Processed client-side only)</label>
                      {!localVideoFile ? (
                        <div
                          onDragOver={(e) => { e.preventDefault(); setVideoDragOver(true); }}
                          onDragLeave={() => setVideoDragOver(false)}
                          onDrop={(e) => { e.preventDefault(); setVideoDragOver(false); handleLocalVideoSelect(e.dataTransfer.files[0]); }}
                          onClick={() => localVideoInputRef.current?.click()}
                          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${videoDragOver ? "border-accent-primary bg-white/10" : "border-white/10 hover:border-accent-primary bg-white/5"}`}
                        >
                          <Upload className="w-10 h-10 mx-auto mb-4 text-slate-500" />
                          <p className="text-white font-semibold">Drag & drop video file here</p>
                          <p className="text-slate-400 text-sm mt-1">or click to browse files</p>
                          <p className="text-slate-500 text-xs mt-3 font-medium">MP4, WebM, MOV supported (processed locally)</p>
                          <input
                            ref={localVideoInputRef}
                            type="file"
                            accept="video/*"
                            onChange={(e) => handleLocalVideoSelect(e.target.files[0])}
                            className="hidden"
                          />
                        </div>
                      ) : (
                        <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-sm">
                          <div className="relative aspect-video bg-black/20 flex items-center justify-center overflow-hidden">
                            <video id="video-preview-player" src={localVideoPreview} className="w-full h-full object-contain" controls muted />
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
                              <span className="text-sm text-slate-300 font-medium truncate">{localVideoFile.name}</span>
                              <span className="text-xs text-slate-500 shrink-0 font-medium">{(localVideoFile.size / (1024 * 1024)).toFixed(1)} MB</span>
                            </div>
                            <button type="button" onClick={extractThumbnail} className="shrink-0 text-xs font-bold bg-accent-primary hover:bg-accent-secondary text-white px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md shadow-accent-primary/15 border border-white/5">
                              Extract Frame as Cover
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Step 2: Extracted Cover Preview */}
                    {coverFile && (
                      <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-2">Step 2: Extracted Cover Image Preview</label>
                        <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-sm max-w-md">
                          <div className="relative aspect-video bg-black/20 flex items-center justify-center overflow-hidden">
                            <img src={coverPreview} className="w-full h-full object-contain" alt="Extracted Preview" />
                            <button
                              type="button"
                              onClick={clearCover}
                              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 shadow-md border border-white/10 flex items-center justify-center text-white hover:bg-red-500 transition-colors cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="px-4 py-3 bg-white/5 border-t border-white/10 flex justify-between items-center">
                            <span className="text-xs text-green-400 font-bold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> Extracted successfully</span>
                            <span className="text-[10px] text-slate-400 font-semibold">{coverFile.name}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. METADATA INPUTS */}
                <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-6">
                  {/* Judul */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Judul</label>
                    <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm" placeholder="Project Title" />
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Harga (IDR) — kosongkan atau 0 untuk Free</label>
                    <input type="number" min="0" value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm" placeholder="e.g. 65000" />
                  </div>

                  {/* TikTok URL */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                      Link TikTok
                    </label>
                    <input type="url" value={tiktokUrl} onChange={e => setTiktokUrl(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm" placeholder="https://tiktok.com/@kidoobileks/video/..." />
                  </div>

                  {/* Instagram URL */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                      Link Instagram
                    </label>
                    <input type="url" value={igUrl} onChange={e => setIgUrl(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary shadow-sm" placeholder="https://instagram.com/p/..." />
                  </div>



                  {/* Cara Beli / Cara Order */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Cara Beli / Cara Order</label>
                    <textarea data-lenis-prevent="true" rows="3" value={orderInfo} onChange={e => setOrderInfo(e.target.value)} onInput={handleAutoResize} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary resize-none overflow-hidden shadow-sm font-medium break-all whitespace-pre-wrap" placeholder={"Contoh:\n1. Chat Discord kidoskiee\n2. TF Dana/Gopay\n3. Kirim bukti TF"} />
                  </div>

                  {/* Description — PF Contents */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Description / Isi Project File</label>
                    <textarea data-lenis-prevent="true" required rows="5" value={description} onChange={e => setDescription(e.target.value)} onInput={handleAutoResize} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-primary resize-none overflow-hidden shadow-sm font-medium break-all whitespace-pre-wrap" placeholder={"Contoh:\n✅ .aep Project File\n✅ Color Correction (CC) Settings\n✅ SFX & Overlays\n✅ Font pack\n\nSoftware: After Effects 2021\nPlugins: Sapphire, BCC, DeepGlow"} />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={uploading || !coverFile}
                  className="btn-mograph w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {uploading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" />{uploadProgress}</>
                  ) : (
                    <><Upload className="w-5 h-5" />Upload & Publish</>
                  )}
                </button>
              </form>
            </motion.div>
          )}

          {/* PROJECTS TAB */}
          {tab === "projects" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {projects.length === 0 ? (
                <div className="p-12 rounded-3xl text-center text-slate-400 font-semibold border border-white/10 bg-black/40 backdrop-blur-md">No projects yet.</div>
              ) : projects.map(p => (
                <div key={p.id} className="rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm border border-white/10 bg-black/40 backdrop-blur-md">
                  <div className="w-full sm:w-32 h-24 rounded-xl overflow-hidden bg-zinc-950 shrink-0 border border-white/10">
                    <img src={p.thumbnailUrl || p.url} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    {editingId === p.id ? (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Judul</label>
                          <input value={editData.title} onChange={e => setEditData(d => ({ ...d, title: e.target.value }))} className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Harga (IDR) — 0 untuk Free</label>
                          <input type="number" min="0" value={editData.price || ""} onChange={e => setEditData(d => ({ ...d, price: e.target.value ? parseInt(e.target.value, 10) : 0 }))} className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white" placeholder="e.g. 65000" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">TikTok Link</label>
                          <input type="url" value={editData.tiktokUrl} onChange={e => setEditData(d => ({ ...d, tiktokUrl: e.target.value }))} className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white" placeholder="TikTok Link" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Instagram Link</label>
                          <input type="url" value={editData.igUrl} onChange={e => setEditData(d => ({ ...d, igUrl: e.target.value }))} className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white" placeholder="Instagram Link" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Cara Beli / Cara Order</label>
                          <textarea data-lenis-prevent="true" rows="3" value={editData.orderInfo || ""} onChange={e => setEditData(d => ({ ...d, orderInfo: e.target.value }))} onInput={handleAutoResize} className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white resize-none overflow-hidden break-all whitespace-pre-wrap" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1">Description / Isi Project File</label>
                          <textarea data-lenis-prevent="true" rows="5" value={editData.description} onChange={e => setEditData(d => ({ ...d, description: e.target.value }))} onInput={handleAutoResize} className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-primary shadow-sm text-white resize-none overflow-hidden break-all whitespace-pre-wrap" />
                        </div>
                        <div className="flex gap-2 pt-1">
                          <button onClick={() => handleEdit(p.id)} className="px-4 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-lg text-xs font-semibold shadow-md cursor-pointer transition-all">Save Changes</button>
                          <button onClick={() => setEditingId(null)} className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 rounded-lg text-xs font-medium cursor-pointer transition-all">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 mb-1.5">
                          <h3 className="font-bold text-white truncate text-base">{p.title}</h3>
                          <span className="px-2 py-0.5 text-[9px] rounded-md font-bold uppercase tracking-wider bg-white/5 text-slate-300 border border-white/10">{p.category}</span>
                        </div>
                        <p className="text-sm text-slate-400 line-clamp-2 font-medium mb-2 leading-relaxed">{p.description}</p>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {p.tiktokUrl && <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded">TikTok</span>}
                          {p.igUrl && <span className="text-[10px] bg-pink-500/10 text-pink-400 border border-pink-500/20 px-2 py-0.5 rounded">Instagram</span>}
                        </div>
                        <p className="text-xs text-slate-500 font-medium">{p.type} • {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : "—"}</p>
                      </>
                    )}
                  </div>
                  {editingId !== p.id && (
                    <div className="flex gap-2 shrink-0 self-start sm:self-center">
                      <button onClick={() => { setEditingId(p.id); setEditData({ title: p.title, price: p.price || 0, orderInfo: p.orderInfo || "", description: p.description, tiktokUrl: p.tiktokUrl || "", igUrl: p.igUrl || "" }); }} className="p-2 bg-white/5 border border-white/10 shadow-sm hover:border-white/20 hover:bg-white/10 rounded-lg transition-colors cursor-pointer" title="Edit"><Edit3 className="w-4 h-4 text-slate-300" /></button>
                      {deleteConfirm === p.id ? (
                        <div className="flex gap-1 bg-red-950/20 p-1 rounded-lg border border-red-500/20">
                          <button onClick={() => handleDelete(p.id)} className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-md text-xs font-bold cursor-pointer">Delete</button>
                          <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-md text-xs font-medium border border-white/10 cursor-pointer">No</button>
                        </div>
                      ) : (
                        <button onClick={() => setDeleteConfirm(p.id)} className="p-2 bg-white/5 border border-white/10 shadow-sm hover:border-red-500/30 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer" title="Delete"><Trash2 className="w-4 h-4 text-red-400" /></button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )}

          {/* MESSAGES TAB */}
          {tab === "messages" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {messages.length === 0 ? (
                <div className="p-12 rounded-3xl text-center text-slate-400 font-semibold border border-white/10 bg-black/40 backdrop-blur-md">No messages yet.</div>
              ) : messages.map(m => (
                <div key={m.id} className={`rounded-2xl p-5 relative shadow-sm border border-white/10 bg-black/40 backdrop-blur-md ${!m.read ? "border-l-4 border-l-accent-primary" : ""}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className={`font-bold text-white ${!m.read ? "text-base" : "text-sm"}`}>{m.name}</h3>
                        {!m.read && <span className="w-2 h-2 bg-accent-primary rounded-full animate-pulse" />}
                      </div>
                      <a href={`mailto:${m.email}`} className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 font-medium"><Mail className="w-3.5 h-3.5 text-slate-500" />{m.email}</a>
                      <p className={`mt-3 leading-relaxed ${!m.read ? "text-slate-200 font-medium text-sm" : "text-slate-400 text-sm"}`}>{m.message}</p>
                      <p className="text-[10px] text-slate-500 mt-3 flex items-center gap-1 font-semibold uppercase tracking-wider"><Clock className="w-3.5 h-3.5 text-slate-500" />{new Date(m.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2 shrink-0 flex-col sm:flex-row">
                      {!m.read && <button onClick={() => handleMarkRead(m.id)} className="px-3 py-1.5 bg-accent-primary hover:bg-accent-secondary text-white rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer">Mark Read</button>}
                      <button onClick={() => handleDeleteMsg(m.id)} className="p-2 bg-white/5 border border-white/10 shadow-sm hover:border-red-500/30 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"><Trash2 className="w-4 h-4 text-red-400" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* SOCIALS TAB */}
          {tab === "socials" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl glass bg-black/40 border border-white/10 shadow-2xl">
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10"><Link2 className="w-6 h-6 text-accent-primary" /></div>
                <div><h2 className="text-2xl font-bold text-white">Social Links</h2><p className="text-slate-400 text-sm">Update your social media URLs</p></div>
              </div>
              <div className="space-y-4">
                {socials.map((s) => (
                  <div key={s.id} className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/2 hover:bg-white/5 transition-all">
                    <div className="w-10 h-10 bg-black/30 rounded-xl flex items-center justify-center border border-white/10 shadow-sm flex-shrink-0">
                      <span className="text-xs font-black text-slate-300 uppercase tracking-wider">{s.label.slice(0, 2)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">{s.label}</p>
                      <input
                        type="url"
                        defaultValue={s.href}
                        onBlur={(e) => {
                          if (e.target.value !== s.href) handleSaveSocial(s.id, e.target.value);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") { e.target.blur(); }
                        }}
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent-primary shadow-sm font-medium"
                        placeholder={`https://...`}
                      />
                    </div>
                    {savingSocial === s.id && <Loader2 className="w-4 h-4 text-accent-primary animate-spin flex-shrink-0" />}
                    {savingSocial !== s.id && <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 opacity-50" />}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-6 text-center font-medium">Changes auto-save when you click away or press Enter</p>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
