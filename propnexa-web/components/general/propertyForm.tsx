"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import type { City } from "@/interface";
import { toast } from "sonner";
import { addProperty } from "@/lib/property-actions";

const input = "mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-lg border bg-white p-5">
      <legend className="px-1 text-lg font-semibold">{title}</legend>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function AddPropertyForm({ cities }: { cities: City[] }) {
  const [type, setType] = useState("house");
  const [notice, setNotice] = useState("");
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);

  function addPhotos(e: ChangeEvent<HTMLInputElement>) {
    const added = Array.from(e.target.files ?? [])
      .slice(0, 10 - photos.length)
      .map((file) => ({ file, url: URL.createObjectURL(file) }));
    setPhotos([...photos, ...added]);
    setNotice("");
    e.target.value = ""; 
  }

  function removePhoto(url: string) {
    URL.revokeObjectURL(url);
    setPhotos(photos.filter((p) => p.url !== url));
  }

async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  if (photos.length === 0) return toast.error("Please add at least one photo");

  const form = e.currentTarget;
  const data = new FormData(form);
  data.delete("images");
  photos.forEach((p) => data.append("images", p.file));

  const result = await addProperty(data);
  if (!result.ok) return toast.error(result.message);

  toast.success(result.message);
  form.reset();
  setPhotos([]);
  setType("house");
}

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      <Group title="Property details">
        <div className="max-w-md sm:col-span-2">
          <Field label="Title">
            <input name="title" required placeholder="5 marla house in Johar Town" className={input} />
          </Field>
        </div>
        <Field label="Sell or rent">
          <select name="purpose" className={input}>
            <option value="sale">Sell</option>
            <option value="rent">Rent out</option>
          </select>
        </Field>
        <Field label="Property type">
          <select name="propertyType" value={type} onChange={(e) => setType(e.target.value)} className={input}>
            <option value="house">House</option>
            <option value="flat">Flat</option>
            <option value="plot">Plot</option>
            <option value="commercial">Commercial</option>
          </select>
        </Field>
        <Field label="Price (PKR, monthly for rent)">
          <input name="price" type="number" min="1" required className={input} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Area">
            <input name="areaSize" type="number" min="0.1" step="any" required className={input} />
          </Field>
          <Field label="Unit">
            <select name="areaUnit" className={input}>
              <option value="marla">Marla</option>
              <option value="kanal">Kanal</option>
              <option value="sqft">Sq ft</option>
            </select>
          </Field>
        </div>
        {(type === "house" || type === "flat") && (
          <Field label="Bedrooms">
            <input name="bedrooms" type="number" min="0" className={input} />
          </Field>
        )}
        {type !== "plot" && (
          <Field label="Bathrooms">
            <input name="bathrooms" type="number" min="0" className={input} />
          </Field>
        )}
      </Group>

      <Group title="Location">
        <Field label="City">
          <select name="city" required defaultValue="" className={input}>
            <option value="" disabled>Select a city</option>
            {cities.map((c) => (
              <option key={c.documentId} value={c.documentId}>{c.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Area or society">
          <input name="area" required className={input} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Street address">
            <input name="street" className={input} />
          </Field>
        </div>
      </Group>

      <Group title="Photos and description">
        <div className="sm:col-span-2">
          <label className="block cursor-pointer rounded-md border-2 border-dashed border-neutral-300 p-6 text-center text-sm font-medium focus-within:border-[#3b3c98] hover:border-[#3b3c98]">
            Add photos ({photos.length}/10)
            <input type="file" accept="image/*" multiple onChange={addPhotos} className="sr-only" />
          </label>

          {photos.length > 0 && (
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {photos.map((p) => (
                <li key={p.url} className="relative">
                  <img src={p.url} alt={p.file.name} className="aspect-square w-full rounded-md object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(p.url)}
                    aria-label={`Remove ${p.file.name}`}
                    className="absolute right-1 top-1 h-7 w-7 rounded-full bg-black/70 text-white"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="sm:col-span-2">
          <Field label="Description">
            <textarea name="description" rows={5} className={input} />
          </Field>
        </div>
      </Group>

      <button className="w-full rounded-md bg-[#3b3c98] py-3 font-semibold text-white">
        Send for review
      </button>
      {notice && <p role="status" className="text-center text-sm">{notice}</p>}
    </form>
  );
}