import { useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { blankLike, fieldKind, humanize } from "@/lib/admin-content";

type Json = unknown;
type Props = { value: Json; template: Json; onChange: (v: Json) => void; name?: string | undefined };

const inputCls = "mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-hidden transition focus:border-gold focus:ring-2 focus:ring-gold/40";

/** Renders an editor for any JSON section: text fields, images and add/remove lists. */
export function ContentEditor({ value, template, onChange, name }: Props) {
  if (typeof value === "string") {
    const key = name ?? "";
    const kind = fieldKind(key, value);
    const label = humanize(key || "text");
    if (kind === "image") return <ImageField label={label} value={value} onChange={onChange} />;
    return (
      <label className="block text-sm font-semibold text-foreground">
        {label}
        {kind === "long" ? (
          <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} font-normal`} />
        ) : (
          <input value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} font-normal`} />
        )}
      </label>
    );
  }
  if (Array.isArray(value)) {
    const itemTemplate = Array.isArray(template) && template.length > 0 ? template[0] : value[0];
    return <ListField label={humanize(name ?? "items")} items={value} itemTemplate={itemTemplate} onChange={onChange} />;
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, Json>;
    const tpl = (template && typeof template === "object" ? template : {}) as Record<string, Json>;
    return (
      <div className="grid gap-5">
        {Object.entries(obj).map(([k, v]) => (
          <ContentEditor key={k} name={k} value={v} template={tpl[k] ?? v} onChange={(nv) => onChange({ ...obj, [k]: nv })} />
        ))}
      </div>
    );
  }
  return null;
}

function itemTitle(item: Json, i: number): string {
  if (item && typeof item === "object") {
    const o = item as Record<string, Json>;
    for (const k of ["title", "name", "number", "caption", "text"]) {
      const v = o[k];
      if (typeof v === "string" && v.trim()) return v.length > 60 ? `${v.slice(0, 60)}…` : v;
    }
  }
  return `Item ${i + 1}`;
}

function ListField({ label, items, itemTemplate, onChange }: { label: string; items: Json[]; itemTemplate: Json; onChange: (v: Json) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    const a = next[i];
    next[i] = next[j];
    next[j] = a;
    onChange(next);
    setOpen(j);
  };
  return (
    <div className="rounded-xl border border-border bg-background/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-display text-sm font-bold tracking-wide text-primary">{label} <span className="ml-1 rounded-full bg-gold/20 px-2 py-0.5 font-sans text-xs text-primary">{items.length}</span></h4>
        <button type="button" onClick={() => { onChange([...items, blankLike(itemTemplate ?? "")]); setOpen(items.length); }} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90">
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
      <div className="mt-3 space-y-2">
        {items.map((item, i) => (
          <div key={i} className="rounded-lg border border-border bg-card">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-2">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="min-w-0 truncate text-left text-sm font-medium text-foreground">
                {itemTitle(item, i)}
              </button>
              <div className="flex shrink-0 items-center gap-1">
                <IconBtn label="Move up" onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
                <IconBtn label="Move down" onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
                <IconBtn label="Remove" danger onClick={() => { if (confirm("Remove this item?")) { onChange(items.filter((_, x) => x !== i)); setOpen(null); } }}><Trash2 className="h-4 w-4" /></IconBtn>
              </div>
            </div>
            {open === i && (
              <div className="border-t border-border p-4">
                <ContentEditor value={item} template={itemTemplate} name={typeof item === "string" ? "text" : undefined} onChange={(nv) => onChange(items.map((x, xi) => (xi === i ? nv : x)))} />
              </div>
            )}
          </div>
        ))}
        {items.length === 0 && <p className="py-2 text-sm text-muted-foreground">Nothing here yet. Click Add.</p>}
      </div>
    </div>
  );
}

function IconBtn({ label, onClick, danger, children }: { label: string; onClick: () => void; danger?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={`rounded-md p-1.5 transition ${danger ? "text-destructive hover:bg-destructive/10" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
      {children}
    </button>
  );
}

const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  async function upload(file: File) {
    setBusy(true);
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const up = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
    if (up.error) { setBusy(false); toast.error("Upload failed. Please try again."); return; }
    const signed = await supabase.storage.from("media").createSignedUrl(path, TEN_YEARS);
    setBusy(false);
    if (signed.error) { toast.error("Upload failed. Please try again."); return; }
    onChange(signed.data.signedUrl);
    toast.success("Image uploaded — remember to save");
  }
  return (
    <div className="text-sm font-semibold text-foreground">
      {label}
      <div className="mt-1.5 flex flex-wrap items-center gap-3">
        <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
          {value ? <img src={value} alt="" className="h-full w-full object-contain" /> : <span className="text-xs font-normal text-muted-foreground">No image</span>}
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold bg-card px-4 py-2 text-xs font-semibold text-primary hover:bg-gold/10">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          {value ? "Replace image" : "Upload image"}
          <input type="file" accept="image/*" className="sr-only" disabled={busy} onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f); e.target.value = ""; }} />
        </label>
        {value && <button type="button" onClick={() => onChange("")} className="text-xs font-medium text-destructive hover:underline">Remove</button>}
      </div>
    </div>
  );
}
