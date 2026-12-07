"use client";

import { useCallback, useEffect, useState } from "react";
import { ImagePlus, RefreshCw, Trash2, Upload } from "lucide-react";
import presenceCountries from "../../data/presenceCountries.js";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";

async function parseResponse(response) {
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.success) {
    throw new Error(result.error || "Request failed.");
  }
  return result;
}

export default function CountryProjectsManagement() {
  const [country, setCountry] = useState(presenceCountries[0].slug);
  const [projects, setProjects] = useState([]);
  const [imageUrl, setImageUrl] = useState("");
  const [title, setTitle] = useState("");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const authHeaders = useCallback((json = false) => {
    const token = sessionStorage.getItem("adminToken");
    return {
      ...(json ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, []);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `${API_BASE}/api/country-projects/admin/all?country=${encodeURIComponent(country)}`,
        { headers: authHeaders(), credentials: "include", cache: "no-store" },
      );
      const result = await parseResponse(response);
      setProjects(result.data || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }, [authHeaders, country]);

  useEffect(() => {
    const timer = window.setTimeout(loadProjects, 0);
    return () => window.clearTimeout(timer);
  }, [loadProjects]);

  const addProject = async (project) => {
    const response = await fetch(`${API_BASE}/api/country-projects`, {
      method: "POST",
      headers: authHeaders(true),
      credentials: "include",
      body: JSON.stringify({ country, ...project }),
    });
    return parseResponse(response);
  };

  const addImageUrl = async (event) => {
    event.preventDefault();
    if (!imageUrl.trim()) {
      setError("Enter a project image URL.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    try {
      await addProject({ imageUrl: imageUrl.trim(), title });
      setImageUrl("");
      setTitle("");
      setMessage("Country project added.");
      await loadProjects();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  const uploadImages = async (event) => {
    event.preventDefault();
    if (!files.length) {
      setError("Choose at least one image to upload.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    let added = 0;
    const failures = [];

    for (const file of files) {
      try {
        if (!file.type.startsWith("image/")) throw new Error("Only image files are allowed.");
        if (file.size > 5 * 1024 * 1024) throw new Error("Image must be 5 MB or smaller.");

        const uploadResponse = await fetch(`${API_BASE}/api/portfolio/upload`, {
          method: "POST",
          headers: {
            ...authHeaders(),
            "Content-Type": file.type || "application/octet-stream",
          },
          credentials: "include",
          body: file,
        });
        const uploaded = await parseResponse(uploadResponse);
        const defaultTitle = file.name.replace(/\.[^.]+$/, "");
        await addProject({
          imageUrl: uploaded.url,
          title: title.trim() || defaultTitle,
          altText: title.trim() || defaultTitle,
        });
        added += 1;
      } catch (uploadError) {
        failures.push(`${file.name}: ${uploadError.message}`);
      }
    }

    setFiles([]);
    const input = document.getElementById("country-project-upload");
    if (input) input.value = "";
    setSaving(false);
    await loadProjects();

    if (failures.length) {
      setError(`${added} image(s) added. ${failures.length} failed: ${failures[0]}`);
    } else {
      setMessage(`${added} country project image(s) added.`);
      setTitle("");
    }
  };

  const togglePublished = async (project) => {
    setError("");
    setMessage("");
    try {
      const response = await fetch(`${API_BASE}/api/country-projects/${project._id}`, {
        method: "PUT",
        headers: authHeaders(true),
        credentials: "include",
        body: JSON.stringify({ isPublished: !project.isPublished }),
      });
      await parseResponse(response);
      await loadProjects();
    } catch (updateError) {
      setError(updateError.message);
    }
  };

  const deleteProject = async (project) => {
    if (!window.confirm("Delete this country project image?")) return;
    setError("");
    setMessage("");
    try {
      const response = await fetch(`${API_BASE}/api/country-projects/${project._id}`, {
        method: "DELETE",
        headers: authHeaders(),
        credentials: "include",
      });
      await parseResponse(response);
      setProjects((current) => current.filter((item) => item._id !== project._id));
      setMessage("Country project deleted.");
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#111] p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="text-2xl font-black text-white sm:text-3xl">Country Projects</h2>
          <p className="mt-2 text-sm text-white/50">
            Add completed project photos; published projects update the website counts.
          </p>
        </div>
        <button
          type="button"
          onClick={loadProjects}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-white hover:border-[#ef4f25]/60 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-6">
        <label htmlFor="country-project-country" className="mb-2 block text-sm font-bold text-white">
          Select country
        </label>
        <select
          id="country-project-country"
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-sm text-white outline-none focus:border-[#ef4f25] sm:max-w-md"
        >
          {presenceCountries.map((item) => (
            <option key={item.slug} value={item.slug}>{item.country}</option>
          ))}
        </select>
      </div>

      {(error || message) && (
        <p role={error ? "alert" : "status"} className={`rounded-xl border p-4 text-sm ${error ? "border-red-500/30 bg-red-500/5 text-red-200" : "border-emerald-500/30 bg-emerald-500/5 text-emerald-200"}`}>
          {error || message}
        </p>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <form onSubmit={addImageUrl} className="space-y-4 rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-6">
          <h3 className="flex items-center gap-2 font-bold text-white">
            <ImagePlus size={18} className="text-[#ef4f25]" /> Add project by image URL
          </h3>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={150}
            placeholder="Project name (optional)"
            className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none focus:border-[#ef4f25]"
          />
          <input
            type="url"
            value={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
            placeholder="https://example.com/project.jpg"
            required
            className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none focus:border-[#ef4f25]"
          />
          <button type="submit" disabled={saving} className="rounded-xl bg-[#ef4f25] px-5 py-3 text-sm font-bold text-white disabled:opacity-50">
            {saving ? "Saving..." : "Add project"}
          </button>
        </form>

        <form onSubmit={uploadImages} className="space-y-4 rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-6">
          <h3 className="flex items-center gap-2 font-bold text-white">
            <Upload size={18} className="text-[#ef4f25]" /> Upload project photos
          </h3>
          <p className="text-xs text-white/50">JPG, PNG, WEBP or GIF · max 5 MB each.</p>
          <input
            id="country-project-upload"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={(event) => setFiles(Array.from(event.target.files || []))}
            className="block w-full rounded-xl border border-white/10 bg-[#080808] p-3 text-sm text-white file:mr-4 file:rounded-lg file:border-0 file:bg-[#ef4f25] file:px-4 file:py-2 file:font-bold file:text-white"
          />
          <button type="submit" disabled={saving} className="rounded-xl bg-[#ef4f25] px-5 py-3 text-sm font-bold text-white disabled:opacity-50">
            {saving ? "Uploading..." : `Upload ${files.length || ""} project photo(s)`}
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-6">
        <h3 className="mb-5 text-lg font-bold text-white">
          {presenceCountries.find((item) => item.slug === country)?.country} projects ({projects.length})
        </h3>
        {loading ? (
          <p className="text-sm text-white/50">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-white/45">
            No project photos added for this country yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project._id} className="overflow-hidden rounded-xl border border-white/10 bg-[#090909]">
                <img src={project.imageUrl} alt={project.altText || project.title || "Country project"} className="aspect-[4/3] w-full object-cover" />
                <div className="flex items-center justify-between gap-3 p-3">
                  <p className="min-w-0 truncate text-sm font-semibold text-white/80">
                    {project.title || "Completed project"}
                  </p>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => togglePublished(project)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${project.isPublished ? "bg-emerald-500/10 text-emerald-300" : "bg-white/10 text-white/50"}`}
                    >
                      {project.isPublished ? "Published" : "Hidden"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProject(project)}
                      aria-label={`Delete ${project.title || "project"}`}
                      className="rounded-lg p-2 text-red-300 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
