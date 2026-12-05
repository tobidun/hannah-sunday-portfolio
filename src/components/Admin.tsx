"use client";

import { useCallback, useEffect, useState } from "react";
import { BarChart3, ExternalLink, FolderKanban, LayoutDashboard, Menu, Settings, UploadCloud, X } from "lucide-react";
import type { PortfolioRecord, SiteContent } from "../context/ContentContext";
import { AdminButton, AdminInput, AdminTextArea } from "./ui/AdminControls";
import { ToastContainer, type ToastData } from "./ui/Toast";

const emptyProject: Omit<PortfolioRecord, "id"> = {
  title: "",
  category: "",
  description: "",
  image: "",
  images: [],
  video: "",
  tags: [],
  position: 0,
  published: true,
};

const Admin = () => {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [project, setProject] = useState<(Omit<PortfolioRecord, "id"> & { id?: number })>(emptyProject);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [contentTab, setContentTab] = useState("profile");
  const [activePage, setActivePage] = useState(
    typeof window !== "undefined" && window.location.pathname === "/admin/content"
      ? "content"
      : typeof window !== "undefined" && window.location.pathname === "/admin/projects"
        ? "projects"
        : "overview"
  );

  const navigate = (page: "overview" | "content" | "projects") => {
    const path = page === "overview" ? "/admin" : `/admin/${page}`;
    window.history.pushState({}, "", path);
    setActivePage(page);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showToast = useCallback((type: ToastData["type"], message: string) => {
    setToasts((current) => [...current, { id: Date.now(), type, message }]);
  }, []);

  const closeToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  useEffect(() => {
    fetch("/api/admin/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => setUser(data))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    fetch("/api/admin/content")
      .then((response) => response.json())
      .then(setContent)
      .catch(() => showToast("error", "Could not load portfolio content."));
  }, [user, showToast]);

  const login = async (event: React.FormEvent) => {
    event.preventDefault();
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      const data = await response.json();
      showToast("error", data.error || "Login failed.");
      return;
    }
    setUser(await response.json());
    showToast("success", "Signed in successfully.");
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setUser(null);
    showToast("success", "Signed out successfully.");
  };

  const saveContent = async () => {
    if (!content) return;
    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        personal: content.personal,
        hero: content.hero,
        about: content.about,
        social_links: content.social_links,
        stats: content.stats,
        skills: content.skills,
        tools: content.tools,
        services: content.services,
      }),
    });
    if (!response.ok) {
      showToast("error", "Could not save general content.");
      return;
    }
    showToast("success", "General content saved.");
  };

  const saveProject = async (event: React.FormEvent) => {
    event.preventDefault();
    const response = await fetch(
      project.id ? `/api/admin/portfolio/${project.id}` : "/api/admin/portfolio",
      {
        method: project.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      }
    );
    if (!response.ok) {
      showToast("error", "Could not save project.");
      return;
    }
    const saved = await response.json();
    if (!content) return;
    setContent({
      ...content,
      portfolio: project.id
        ? content.portfolio.map((item) => (item.id === project.id ? saved : item))
        : [...content.portfolio, saved],
    });
    setProject(emptyProject);
    showToast("success", project.id ? "Project updated." : "Project added.");
  };

  const uploadImages = async (files: FileList | null, multiple = false) => {
    if (!files?.length) return;
    setUploading(true);

    try {
      const configResponse = await fetch("/api/admin/cloudinary/signature");
      if (!configResponse.ok) {
        const data = await configResponse.json();
        throw new Error(data.error || "Could not prepare image upload.");
      }
      const config = await configResponse.json();

      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.append("file", file);
        form.append("api_key", config.apiKey);
        form.append("timestamp", String(config.timestamp));
        form.append("signature", config.signature);
        form.append("folder", config.folder);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`,
          { method: "POST", body: form }
        );
        if (!response.ok) throw new Error(`Upload failed for ${file.name}.`);
        const data = await response.json();
        uploadedUrls.push(data.secure_url);
      }

      if (multiple) {
        setProject((current) => ({
          ...current,
          images: [...(current.images || []), ...uploadedUrls],
        }));
      } else {
        setProject((current) => ({ ...current, image: uploadedUrls[0] }));
      }
      showToast("success", multiple ? `${uploadedUrls.length} image(s) uploaded.` : "Cover image uploaded.");
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const uploadProfileImage = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);

    try {
      const configResponse = await fetch("/api/admin/cloudinary/signature");
      if (!configResponse.ok) {
        const data = await configResponse.json();
        throw new Error(data.error || "Could not prepare image upload.");
      }
      const config = await configResponse.json();
      const form = new FormData();
      form.append("file", files[0]);
      form.append("api_key", config.apiKey);
      form.append("timestamp", String(config.timestamp));
      form.append("signature", config.signature);
      form.append("folder", config.folder);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`,
        { method: "POST", body: form }
      );
      if (!response.ok) throw new Error("Profile image upload failed.");
      const data = await response.json();
      setContent((current) => current ? {
        ...current,
        personal: { ...current.personal, image: data.secure_url },
      } : current);
      showToast("success", "Profile image uploaded.");
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Profile image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const deleteProject = async (id: number) => {
    if (!content) return;
    const response = await fetch(`/api/admin/portfolio/${id}`, { method: "DELETE" });
    if (!response.ok) {
      showToast("error", "Could not delete project.");
      return;
    }
    setContent({ ...content, portfolio: content.portfolio.filter((item) => item.id !== id) });
    showToast("success", "Project deleted.");
  };

  if (loading) return (
    <>
      <div className="min-h-screen bg-white text-dark-50 flex items-center justify-center">Loading...</div>
      <ToastContainer toasts={toasts} onClose={closeToast} />
    </>
  );

  if (!user) {
    return (
      <>
      <main className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <form onSubmit={login} className="glass-card w-full max-w-md rounded-2xl p-8 box-border">
          <div className="mb-6 flex items-center gap-3">
            <img
              src={content?.personal.image || "/hannah-sunday.jpg"}
              alt="Hannah Sunday"
              className="h-12 w-12 shrink-0 rounded-xl border-2 border-slate-100 object-cover object-top shadow-lg"
            />
            <div>
              <h1 className="text-2xl font-display font-bold text-dark-50">Portfolio Admin</h1>
              <p className="text-sm text-dark-300">Hannah Sunday</p>
            </div>
          </div>
          <p className="mb-6 text-sm text-dark-300">Sign in to edit the public site.</p>
          <div className="space-y-5">
            <AdminInput
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
            <AdminInput
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
              required
            />
            <AdminButton type="submit" className="h-12 w-full">Sign In</AdminButton>
          </div>
        </form>
      </main>
      <ToastContainer toasts={toasts} onClose={closeToast} />
      </>
    );
  }

  if (!content) return (
    <>
      <div className="min-h-screen bg-white text-dark-50 p-8">Loading content...</div>
      <ToastContainer toasts={toasts} onClose={closeToast} />
    </>
  );

  return (
    <>
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-slate-200 bg-white px-4 py-5 transition-transform lg:translate-x-0 ${mobileNavOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-8 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <img
              src={content?.personal.image || "/hannah-sunday.jpg"}
              alt="Hannah Sunday"
              className="h-11 w-11 shrink-0 rounded-lg border-2 border-slate-100 object-cover object-top shadow-sm"
            />
            <div>
              <div className="font-display font-bold">Hannah Sunday</div>
              <div className="text-xs text-slate-500">Portfolio Admin</div>
            </div>
          </div>
          <button type="button" aria-label="Close menu" onClick={() => setMobileNavOpen(false)} className="rounded-md p-2 text-slate-500 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1">
          {[
            { label: "Overview", page: "overview" as const, icon: LayoutDashboard },
            { label: "Site Content", page: "content" as const, icon: Settings },
            { label: "Portfolio", page: "projects" as const, icon: FolderKanban },
          ].map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => navigate(item.page)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${activePage === item.page ? "bg-primary-50 text-primary-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-5 left-4 right-4 border-t border-slate-200 pt-4">
          <AdminButton variant="secondary" type="button" onClick={logout} className="w-full">Sign Out</AdminButton>
        </div>
      </aside>

      {mobileNavOpen && <button aria-label="Close menu" type="button" onClick={() => setMobileNavOpen(false)} className="fixed inset-0 z-30 bg-slate-950/20 lg:hidden" />}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Open menu" onClick={() => setMobileNavOpen(true)} className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="text-sm font-bold text-slate-900">{activePage === "overview" ? "Overview" : activePage === "content" ? "Site Content" : "Portfolio"}</div>
              <div className="text-xs text-slate-500">{user.email}</div>
            </div>
          </div>
          <AdminButton variant="secondary" type="button" onClick={() => window.open("/", "_blank")} className="gap-2 px-3 sm:px-4">
            <ExternalLink className="h-4 w-4" />
            <span className="hidden sm:inline">View Site</span>
          </AdminButton>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">

        {activePage === "overview" && (
        <section id="admin-overview" className="scroll-mt-24">
          <div className="mb-5">
            <p className="text-sm font-semibold text-primary-600">Dashboard</p>
            <h1 className="mt-1 text-2xl font-display font-bold text-slate-950 sm:text-3xl">Welcome back, Hannah</h1>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-600"><FolderKanban className="h-5 w-5" /></div>
              <div className="text-2xl font-bold text-slate-950">{content.portfolio.length}</div>
              <div className="mt-1 text-sm text-slate-500">Portfolio projects</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary-50 text-secondary-600"><BarChart3 className="h-5 w-5" /></div>
              <div className="text-2xl font-bold text-slate-950">{content.portfolio.filter((item) => item.published).length}</div>
              <div className="mt-1 text-sm text-slate-500">Published projects</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-600"><Settings className="h-5 w-5" /></div>
              <div className="text-2xl font-bold text-slate-950">{content.services.length}</div>
              <div className="mt-1 text-sm text-slate-500">Active services</div>
            </div>
          </div>
        </section>
        )}

        {activePage === "content" && (
        <section id="admin-content" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary-600">Website Information</p>
              <h1 className="mt-1 text-2xl font-display font-bold text-slate-950">Site Content</h1>
            </div>
            <AdminButton type="button" onClick={saveContent}>Save Changes</AdminButton>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
            <div className="flex min-w-max gap-1">
              {["profile", "hero", "about", "skills", "stats", "social", "services"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setContentTab(tab)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${contentTab === tab ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="admin-panel">
            {contentTab === "profile" && (
              <div>
                <h2 className="text-xl font-display font-bold mb-1">Profile</h2>
                <p className="text-sm text-slate-500 mb-6">Personal details shown across the portfolio.</p>
                <div className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-slate-100 bg-slate-100 shadow-sm">
                    {content.personal.image ? (
                      <img src={content.personal.image} alt="Profile preview" className="h-full w-full object-cover object-top" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-primary text-xl font-bold text-white">HS</div>
                    )}
                  </div>
                  <div className="flex-1 space-y-3">
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(event) => uploadProfileImage(event.target.files)}
                        disabled={uploading}
                      />
                      <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50">
                        <UploadCloud className="h-4 w-4" />
                        {uploading ? "Uploading..." : "Upload Portrait"}
                      </span>
                    </label>
                    <Field label="Profile Image URL" value={content.personal.image || ""} onChange={(value) => setContent({ ...content, personal: { ...content.personal, image: value } })} />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Name" value={content.personal.name} onChange={(value) => setContent({ ...content, personal: { ...content.personal, name: value } })} />
                  <Field label="Title" value={content.personal.title} onChange={(value) => setContent({ ...content, personal: { ...content.personal, title: value } })} />
                  <Field label="Email" value={content.personal.email} onChange={(value) => setContent({ ...content, personal: { ...content.personal, email: value } })} />
                  <Field label="Phone" value={content.personal.phone1} onChange={(value) => setContent({ ...content, personal: { ...content.personal, phone1: value } })} />
                  <Field label="Alternative Phone" value={content.personal.phone2} onChange={(value) => setContent({ ...content, personal: { ...content.personal, phone2: value } })} />
                  <Field label="Location" value={content.personal.location} onChange={(value) => setContent({ ...content, personal: { ...content.personal, location: value } })} />
                </div>
              </div>
            )}

            {contentTab === "hero" && (
              <div>
                <h2 className="text-xl font-display font-bold mb-1">Hero Section</h2>
                <p className="text-sm text-slate-500 mb-6">The main introduction visitors see first.</p>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Badge" value={content.hero.badge} onChange={(value) => setContent({ ...content, hero: { ...content.hero, badge: value } })} />
                  <TextField label="Description" value={content.hero.description} onChange={(value) => setContent({ ...content, hero: { ...content.hero, description: value } })} />
                </div>
              </div>
            )}

            {contentTab === "about" && (
              <div>
                <h2 className="text-xl font-display font-bold mb-1">About Section</h2>
                <p className="text-sm text-slate-500 mb-6">Your short professional biography.</p>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Heading" value={content.about.heading} onChange={(value) => setContent({ ...content, about: { ...content.about, heading: value } })} />
                  <TextField label="Biography" value={content.about.bio} onChange={(value) => setContent({ ...content, about: { ...content.about, bio: value } })} />
                </div>
              </div>
            )}

            {contentTab === "skills" && (
              <div>
                <h2 className="text-xl font-display font-bold mb-1">Skills & Tools</h2>
                <p className="text-sm text-slate-500 mb-6">Separate each item with a comma.</p>
                <div className="grid gap-5 md:grid-cols-2">
                  <TextField label="Skills" value={content.skills.join(", ")} onChange={(value) => setContent({ ...content, skills: value.split(",").map((item) => item.trim()).filter(Boolean) })} />
                  <TextField label="Tools" value={content.tools.join(", ")} onChange={(value) => setContent({ ...content, tools: value.split(",").map((item) => item.trim()).filter(Boolean) })} />
                </div>
              </div>
            )}

            {contentTab === "stats" && (
              <div>
                <h2 className="text-xl font-display font-bold mb-1">Achievements</h2>
                <p className="text-sm text-slate-500 mb-6">Use one row per stat: <strong>Value | Label</strong>.</p>
                <TextField label="Stats" value={content.stats.map((item) => `${item.value} | ${item.label}`).join("\n")} onChange={(value) => setContent({ ...content, stats: value.split("\n").map((line) => line.split("|").map((part) => part.trim())).filter((parts) => parts.length >= 2).map(([statValue, label]) => ({ value: statValue, label })) })} />
              </div>
            )}

            {contentTab === "social" && (
              <div>
                <h2 className="text-xl font-display font-bold mb-1">Social Links</h2>
                <p className="text-sm text-slate-500 mb-6">Use one row per link: <strong>Platform | URL</strong>.</p>
                <TextField label="Social Links" value={content.social_links.map((item) => `${item.name} | ${item.url}`).join("\n")} onChange={(value) => setContent({ ...content, social_links: value.split("\n").map((line) => line.split("|").map((part) => part.trim())).filter((parts) => parts.length >= 2).map(([name, url]) => ({ name, url, icon: name })) })} />
              </div>
            )}

            {contentTab === "services" && (
              <div>
                <h2 className="text-xl font-display font-bold mb-1">Services</h2>
                <p className="text-sm text-slate-500 mb-6">Use one row per service: <strong>Title | Description</strong>.</p>
                <TextField label="Services" value={content.services.map((item) => `${item.title} | ${item.description}`).join("\n")} onChange={(value) => setContent({ ...content, services: value.split("\n").map((line) => line.split("|").map((part) => part.trim())).filter((parts) => parts.length >= 2).map(([title, description], index) => ({ id: index + 1, title, description, icon: content.services[index]?.icon || "Target" })) })} />
              </div>
            )}
          </div>
        </section>
        )}

        {activePage === "projects" && (
        <section id="admin-projects" className="admin-panel scroll-mt-24">
          <h2 className="text-2xl font-display font-bold mb-6">Portfolio Projects</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              {content.portfolio.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setProject({ ...item })}
                  className="w-full text-left glass-card rounded-xl p-4 border border-white/5 hover:border-primary-500/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-semibold">{item.title}</div>
                      <div className="text-sm text-dark-300">{item.category}</div>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs text-dark-400">{item.published ? "Published" : "Hidden"}</span>
                      <AdminButton
                        variant="danger"
                        type="button"
                        className="h-8 px-3 text-xs"
                        onClick={(event) => { event.stopPropagation(); deleteProject(item.id); }}
                      >Delete</AdminButton>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <form onSubmit={saveProject} className="glass-card rounded-xl p-5 space-y-4">
              <h3 className="font-display font-bold text-lg">{project.id ? "Edit Project" : "New Project"}</h3>
              <Field label="Title" value={project.title} onChange={(value) => setProject({ ...project, title: value })} />
              <Field label="Category" value={project.category} onChange={(value) => setProject({ ...project, category: value })} />
              <TextField label="Description" value={project.description} onChange={(value) => setProject({ ...project, description: value })} />
              <div className="space-y-3 rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Cover Image</p>
                    <p className="text-xs text-slate-500">Upload a JPG, PNG, or WebP.</p>
                  </div>
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(event) => uploadImages(event.target.files, false)}
                      disabled={uploading}
                    />
                    <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50">
                      <UploadCloud className="h-4 w-4" />
                      {uploading ? "Uploading..." : "Upload"}
                    </span>
                  </label>
                </div>
                {project.image && (
                  <img src={project.image} alt="Project cover preview" className="h-36 w-full rounded-lg border border-slate-200 object-cover" />
                )}
                <Field label="Cover Image URL" value={project.image || ""} onChange={(value) => setProject({ ...project, image: value })} />
              </div>

              <div className="space-y-3 rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Gallery Images</p>
                    <p className="text-xs text-slate-500">Upload multiple project images.</p>
                  </div>
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      className="hidden"
                      onChange={(event) => uploadImages(event.target.files, true)}
                      disabled={uploading}
                    />
                    <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50">
                      <UploadCloud className="h-4 w-4" />
                      {uploading ? "Uploading..." : "Add Images"}
                    </span>
                  </label>
                </div>
                {(project.images || []).length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {(project.images || []).map((image, index) => (
                      <div key={`${image}-${index}`} className="relative">
                        <img src={image} alt={`Project gallery ${index + 1}`} className="h-24 w-full rounded-lg border border-slate-200 object-cover" />
                        <button
                          type="button"
                          aria-label="Remove gallery image"
                          onClick={() => setProject((current) => ({ ...current, images: (current.images || []).filter((_, itemIndex) => itemIndex !== index) }))}
                          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-slate-700 shadow"
                        >×</button>
                      </div>
                    ))}
                  </div>
                )}
                <TextField label="Image URLs (comma separated)" value={(project.images || []).join(", ")} onChange={(value) => setProject({ ...project, images: value.split(",").map((item) => item.trim()).filter(Boolean) })} />
              </div>
              <Field label="Video URL" value={project.video || ""} onChange={(value) => setProject({ ...project, video: value })} />
              <TextField label="Tags (comma separated)" value={project.tags.join(", ")} onChange={(value) => setProject({ ...project, tags: value.split(",").map((item) => item.trim()).filter(Boolean) })} />
              <label className="flex items-center gap-3 text-sm">
                <input type="checkbox" checked={project.published !== false} onChange={(event) => setProject({ ...project, published: event.target.checked })} />
                Published
              </label>
              <div className="flex gap-3">
                <AdminButton type="submit">{project.id ? "Save Project" : "Add Project"}</AdminButton>
                {project.id && <AdminButton variant="secondary" type="button" onClick={() => setProject(emptyProject)}>Cancel</AdminButton>}
              </div>
            </form>
          </div>
        </section>
        )}
      </div>
      </div>

      <style>{`
        .admin-panel { border: 1px solid #e2e8f0; background: white; border-radius: 12px; padding: 24px; box-shadow: 0 12px 32px rgba(15,23,42,.06); }
      `}</style>
    </main>
    <ToastContainer toasts={toasts} onClose={closeToast} />
    </>
  );
};

const Field = ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => (
  <AdminInput label={label} value={value} onChange={(event) => onChange(event.target.value)} />
);

const TextField = ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => (
  <AdminTextArea rows={3} label={label} value={value} onChange={(event) => onChange(event.target.value)} />
);

export default Admin;
