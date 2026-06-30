"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Plus, Tags } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { createCategory, updateCategory, deleteCategory } from "@/lib/actions/categories";
import type { Category } from "@/types/database.types";

export function CategoriesManager({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function openCreate() {
    setName("");
    setError("");
    setEditing("new");
  }

  function openEdit(cat: Category) {
    setName(cat.name);
    setError("");
    setEditing(cat);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const formData = new FormData();
      formData.set("name", name);
      if (editing === "new") {
        await createCategory(formData);
      } else if (editing) {
        await updateCategory(editing.id, formData);
      }
      router.refresh();
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    await deleteCategory(deleting.id);
    router.refresh();
    setDeleting(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-neutral-900">Catégories</h1>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90"
        >
          <Plus size={16} /> Nouvelle catégorie
        </button>
      </div>

      <div className="mt-6 grid gap-3">
        {categories.map((cat, i) => (
          <div
            key={cat.id}
            style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
            className="animate-fade-in-up flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
                <Tags size={16} />
              </div>
              <div>
                <div className="text-sm font-medium text-neutral-900">{cat.name}</div>
                <div className="text-xs text-neutral-400">{cat.slug}</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => openEdit(cat)}
                className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100"
                aria-label="Modifier"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => setDeleting(cat)}
                className="rounded-md p-1.5 text-red-500 hover:bg-red-50"
                aria-label="Supprimer"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {categories.length === 0 && (
          <p className="text-sm text-neutral-400">Aucune catégorie pour le moment.</p>
        )}
      </div>

      <Modal
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === "new" ? "Nouvelle catégorie" : "Modifier la catégorie"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700">Nom</label>
            <input
              autoFocus
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-brand-orange px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-brand-orange/90 disabled:opacity-50"
            >
              {saving ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Supprimer la catégorie"
        message={`Supprimer "${deleting?.name}" ? Les produits de cette catégorie n'en auront plus.`}
        confirmLabel="Supprimer"
        danger
      />
    </div>
  );
}
