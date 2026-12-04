"use client";

import { useState, type ChangeEvent } from "react";
import { createClient } from "@/utils/supabase/client";

const imageTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);
const maxImageBytes = 5 * 1024 * 1024;

export default function FeaturedImageField({ initialUrl = "" }: { initialUrl?: string }) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function attachImage(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    setStatus("");
    setError("");
    const extension = imageTypes.get(file.type);
    if (!extension || file.size === 0 || file.size > maxImageBytes) {
      setError("Choose a JPG, PNG, WebP or AVIF image up to 5 MB.");
      input.value = "";
      return;
    }

    const urlInput = input.form?.elements.namedItem("cover_image");
    if (!(urlInput instanceof HTMLInputElement)) return;

    urlInput.setCustomValidity("Wait for the featured image to finish uploading.");
    setUploading(true);

    try {
      const storage = createClient().storage.from("article-covers");
      const filename = `${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await storage.upload(filename, file, {
        contentType: file.type,
        cacheControl: "31536000",
      });
      if (uploadError) throw uploadError;

      setUrl(storage.getPublicUrl(filename).data.publicUrl);
      setStatus("Image attached. Save the article to apply it.");
    } catch {
      setError("Image upload failed. Try again or enter a featured image URL.");
    } finally {
      input.value = "";
      urlInput.setCustomValidity("");
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <label htmlFor="cover_image_file" className="block text-sm font-medium text-brand-text-secondary mb-1">
          Attach Featured Image
        </label>
        <input
          id="cover_image_file"
          type="file"
          accept={Array.from(imageTypes.keys()).join(",")}
          onChange={attachImage}
          disabled={uploading}
          aria-describedby="cover_image_help"
          className="block w-full rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-sm file:mr-3 file:rounded file:border-0 file:bg-white/10 file:px-3 file:py-1 file:text-white disabled:opacity-50"
        />
        <p id="cover_image_help" className="mt-1 text-xs text-brand-text-secondary">JPG, PNG, WebP or AVIF up to 5 MB.</p>
      </div>
      <div>
        <label htmlFor="cover_image" className="block text-sm font-medium text-brand-text-secondary mb-1">
          Featured Image URL
        </label>
        <input
          id="cover_image"
          name="cover_image"
          type="text"
          value={url}
          onChange={(event) => {
            if (uploading) return;
            setUrl(event.target.value);
            setStatus("");
            setError("");
          }}
          aria-disabled={uploading}
          className="w-full rounded-lg border border-white/10 bg-black/50 px-4 py-3 outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
          placeholder="e.g. /images/articles/my-article.jpg or https://..."
        />
      </div>
      <p role="status" className="text-sm text-brand-text-secondary" hidden={!uploading && !status}>
        {uploading ? "Uploading image…" : status}
      </p>
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      {url && (
        // eslint-disable-next-line @next/next/no-img-element -- Preview supports existing external URLs and local paths.
        <img src={url} alt="Featured image preview" className="aspect-video w-full max-w-md rounded-lg border border-white/10 object-cover" />
      )}
    </div>
  );
}
