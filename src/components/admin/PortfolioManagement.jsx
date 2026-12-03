"use client";
import { useEffect, useRef, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Star,
  RefreshCw,
  Upload,
} from "lucide-react";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/portfolio`;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/jpg",
];
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const CATEGORY_OPTIONS = [
  {
    value: "Exhibition Stand Design & Fabrication",
    label: "Exhibition Stand Design & Fabrication",
  },
  {
    value: "Graphic Design & Brand Identity",
    label: "Graphic Design & Brand Identity",
  },
  {
    value: "Web, Social Media & Digital Branding",
    label: "Web, Social Media & Digital Branding",
  },
];

const emptyForm = {
  title: "",
  category: "Exhibition Stand Design & Fabrication",
  description: "",
  clientName: "",
  location: "",
  coverImage: "",
  featured: false,
  published: true,
  showOnHomepage: false,
  showOnOurWork: true,
  displayOrder: 0,
};

export default function PortfolioManagement({ onBack }) {
  const [projects, setProjects] = useState([]);
  const [projectPage, setProjectPage] = useState(1);
  const [projectPageSize, setProjectPageSize] = useState(5);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef(null);

  const getToken = () => sessionStorage.getItem("adminToken");

  const request = async (url, options = {}) => {
    const token = getToken();

    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        `${response.status} ${result.error || result.message || response.statusText || "Request failed"}`,
      );
    }

    return result;
  };

  const loadProjects = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await request(`${API_URL}/admin/all`);
      setProjects(result.data || []);
    } catch (err) {
      setError(err.message || "Projects load nahi ho paaye.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const projectPageCount = Math.max(1, Math.ceil(projects.length / projectPageSize));
  const paginatedProjects = projects.slice(
    (projectPage - 1) * projectPageSize,
    projectPage * projectPageSize,
  );

  useEffect(() => {
    if (projectPage > projectPageCount) setProjectPage(projectPageCount);
  }, [projectPage, projectPageCount]);

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : name === "displayOrder"
            ? Number(value)
            : value,
    }));
  };

  const openNewForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setMessage("");
    setUploadError("");
    setShowForm(true);
  };

  const openEditForm = (project) => {
    setEditingId(project._id);
    setForm({
      ...emptyForm,
      ...project,
      gallery: undefined,
    });
    setError("");
    setMessage("");
    setUploadError("");
    setShowForm(true);
  };

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // allows choosing the same file again

    if (!file) return;

    setUploadError("");

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setUploadError("Sirf JPG, PNG, WEBP ya GIF image upload kar sakte ho.");
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("Image 5 MB se badi hai. Chhoti image choose karo.");
      return;
    }

    setUploading(true);      

    try {
      const token = getToken();

      const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        headers: {
          "Content-Type": file.type,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: file,
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.url) {
        throw new Error(
          result.error || `Upload fail ho gaya (${response.status}).`,
        );
      }

      setForm((previous) => ({ ...previous, coverImage: result.url }));
    } catch (err) {
      setUploadError(err.message || "Upload fail ho gaya.");
    } finally {
      setUploading(false);
    }
  };

  const saveProject = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;

      const result = await request(url, {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(form),
      });

      setMessage(result.message || "Project save ho gaya.");
      setShowForm(false);
      setForm({ ...emptyForm });
      setEditingId(null);
      await loadProjects();
    } catch (err) {
      setError(err.message || "Project save nahi hua.");
    } finally {
      setSaving(false);
    }
  };

  const toggleProject = async (project, field) => {
    setError("");
    setMessage("");

    try {
      await request(`${API_URL}/${project._id}`, {
        method: "PUT",
        body: JSON.stringify({
          ...project,
          [field]: !project[field],
        }),
      });

      setMessage("Project update ho gaya.");
      await loadProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteProject = async (project) => {
    const confirmed = window.confirm(
      `"${project.title}" ko permanently delete karna hai?`,
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await request(`${API_URL}/${project._id}`, {
        method: "DELETE",
      });

      setMessage("Project delete ho gaya.");
      await loadProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[#101010] px-3 py-3 text-sm text-white outline-none transition focus:border-[#ef4f25]";

  return (
    <section className="min-h-screen bg-[#080808] p-4 text-white sm:p-6 lg:p-8">
      
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#ef4f25]">
              Content Management
            </p>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Portfolio Management
            </h1>
          </div>

          <div className="flex gap-2">
            

            <button
              type="button"
              onClick={openNewForm}
              className="flex items-center gap-2 rounded-lg bg-[#ef4f25] px-4 py-3 text-sm font-semibold hover:bg-[#d8431f]"
            >
              <Plus size={18} />
              Add Project
            </button>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#111] p-5">
            <p className="text-sm text-gray-400">Total Projects</p>
            <p className="mt-2 text-3xl font-bold">{projects.length}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111] p-5">
            <p className="text-sm text-gray-400">Published</p>
            <p className="mt-2 text-3xl font-bold">
              {projects.filter((project) => project.published).length}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111] p-5">
            <p className="text-sm text-gray-400">Featured</p>
            <p className="mt-2 text-3xl font-bold">
              {projects.filter((project) => project.featured).length}
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
            {message}
          </div>
        )}

        {showForm && (
          <form
            onSubmit={saveProject}
            className="mb-8 rounded-xl border border-white/10 bg-[#111] p-5 sm:p-7"
          >
            <h2 className="mb-6 text-xl font-semibold">
              {editingId ? "Edit Project" : "Add New Project"}
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="text-sm text-gray-300">
                Project Title *
                <input
                  className={`${inputClass} mt-2`}
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  maxLength={150}
                  required
                  placeholder="e.g. Exhibition Stall - Germany"
                />
              </label>

              <label className="text-sm text-gray-300">
                Category *
                <select
                  className={`${inputClass} mt-2`}
                  name="category"
                  value={form.category}
                  onChange={updateField}
                  required
                >
                  {CATEGORY_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-gray-300">
                Client Name
                <input
                  className={`${inputClass} mt-2`}
                  name="clientName"
                  value={form.clientName}
                  onChange={updateField}
                  maxLength={150}
                  placeholder="Client name"
                />
              </label>

              <label className="text-sm text-gray-300">
                Project Location
                <input
                  className={`${inputClass} mt-2`}
                  name="location"
                  value={form.location}
                  onChange={updateField}
                  maxLength={150}
                  placeholder="e.g. Frankfurt, Germany"
                />
              </label>

              <div className="md:col-span-2">
                <label htmlFor="coverImage" className="text-sm text-gray-300">
                  Cover Image *
                </label>

                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="coverImage"
                    className={`${inputClass} flex-1`}
                    name="coverImage"
                    type="url"
                    value={form.coverImage}
                    onChange={updateField}
                    required
                    placeholder="Paste image URL (https://...) ya Upload image"
                  />

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif,image/jpg,"
                    onChange={uploadImage}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#ef4f25] px-5 py-3 text-sm font-semibold text-[#ef4f25] transition hover:bg-[#ef4f25] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Upload size={16} />
                    {uploading ? "Uploading..." : "Upload image"}
                  </button>
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  URL paste ya device se upload. JPG, PNG, WEBP,JPEG ya GIF,
                  maximum 5 MB.
                </p>

                {uploadError && (
                  <p className="mt-2 text-sm text-red-400">{uploadError}</p>
                )}
              </div>

              {form.coverImage && (
                <div className="md:col-span-2">
                  <p className="mb-2 text-sm text-gray-400">Image Preview</p>
                  <img
                    src={form.coverImage}
                    alt="Project preview"
                    className="h-48 max-w-full rounded-lg border border-white/10 object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    onLoad={(event) => {
                      event.currentTarget.style.display = "block";
                    }}
                  />
                </div>
              )}

              <label className="text-sm text-gray-300 md:col-span-2">
                Description
                <textarea
                  className={`${inputClass} mt-2`}
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  rows={4}
                  maxLength={3000}
                  placeholder="Project details..."
                />
              </label>

              <label className="text-sm text-gray-300">
                Display Order
                <input
                  className={`${inputClass} mt-2`}
                  type="number"
                  name="displayOrder"
                  min={0}
                  max={100000}
                  step={1}
                  value={form.displayOrder}
                  onChange={updateField}
                  required
                />
              </label>

              <div className="flex flex-wrap items-center gap-5 pt-6">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="published"
                    checked={form.published}
                    onChange={updateField}
                    className="accent-[#ef4f25]"
                  />
                  Published
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={updateField}
                    className="accent-[#ef4f25]"
                  />
                  Featured
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="showOnHomepage"
                    checked={Boolean(form.showOnHomepage)}
                    onChange={updateField}
                    className="accent-[#ef4f25]"
                  />
                  Show on Homepage
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="showOnOurWork"
                    checked={Boolean(form.showOnOurWork)}
                    onChange={updateField}
                    className="accent-[#ef4f25]"
                  />
                  Show on Our Work Page
                </label>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#ef4f25] px-6 py-3 text-sm font-semibold hover:bg-[#d8431f] disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Project"
                    : "Save Project"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setError("");
                }}
                className="rounded-lg border border-white/10 px-6 py-3 text-sm hover:bg-white/5"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111]">
          <div className="border-b border-white/10 px-5 py-4">
            <h2 className="font-semibold">All Projects</h2>
          </div>

          {loading ? (
            <p className="p-8 text-center text-sm text-gray-400">
              Projects load ho rahe hain...
            </p>
          ) : projects.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-medium">Abhi koi project nahi hai.</p>
              <p className="mt-2 text-sm text-gray-400">
                Apna pehla project add karne ke liye Add Project par click karo.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {paginatedProjects.map((project) => (
                <div
                  key={project._id}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="h-24 w-full rounded-lg border border-white/10 object-cover sm:w-36"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className="mt-1 text-sm text-gray-400">
                      {project.category}
                      {project.clientName ? ` · ${project.clientName}` : ""}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          project.published
                            ? "bg-green-500/10 text-green-300"
                            : "bg-gray-500/10 text-gray-300"
                        }`}
                      >
                        {project.published ? "Published" : "Unpublished"}
                      </span>
                      {project.featured && (
                        <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs text-orange-300">
                          Featured
                        </span>
                      )}

                      {project.showOnHomepage && (
                        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                          Homepage
                        </span>
                      )}

                      {project.showOnOurWork && (
                        <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                          Our Work Page
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      title={project.published ? "Unpublish" : "Publish"}
                      onClick={() => toggleProject(project, "published")}
                      className="rounded-lg border border-white/10 p-3 hover:border-[#ef4f25]"
                    >
                      {project.published ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>

                    <button
                      type="button"
                      title="Toggle featured"
                      onClick={() => toggleProject(project, "featured")}
                      className={`rounded-lg border p-3 ${
                        project.featured
                          ? "border-[#ef4f25] text-[#ef4f25]"
                          : "border-white/10 hover:border-[#ef4f25]"
                      }`}
                    >
                      <Star size={17} />
                    </button>

                    <button
                      type="button"
                      title="Edit project"
                      onClick={() => openEditForm(project)}
                      className="rounded-lg border border-white/10 p-3 hover:border-[#ef4f25]"
                    >
                      <Pencil size={17} />
                    </button> 

                    <button
                      type="button"
                      title="Delete project"
                      onClick={() => deleteProject(project)}
                      className="rounded-lg border border-white/10 p-3 text-red-400 hover:border-red-400"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && projects.length > 0 && (
            <div className="flex flex-col gap-3 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <select
                aria-label="Projects per page"
                value={projectPageSize}
                onChange={(event) => {
                  setProjectPageSize(Number(event.target.value));
                  setProjectPage(1);
                }}
                className="w-fit rounded-lg border border-white/10 bg-[#090909] px-3 py-2 text-xs text-white outline-none focus:border-[#ef4f25]"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setProjectPage((page) => Math.max(1, page - 1))}
                  disabled={projectPage <= 1}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-[#ef4f25]/50 disabled:cursor-not-allowed disabled:opacity-30"
                >Previous</button>
                <span className="min-w-[90px] text-center text-xs font-semibold text-white">Page {projectPage} of {projectPageCount}</span>
                <button
                  type="button"
                  onClick={() => setProjectPage((page) => Math.min(projectPageCount, page + 1))}
                  disabled={projectPage >= projectPageCount}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-[#ef4f25]/50 disabled:cursor-not-allowed disabled:opacity-30"
                >Next</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
