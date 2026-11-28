"use client";

import { useState, useMemo, useEffect } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faPlus,
  faTrashCan,
  faMagnifyingGlass,
  faCheck,
  faFileLines,
  faPen,
  faFloppyDisk,
} from "@fortawesome/free-solid-svg-icons";
import {
  type ClinicalMacro,
  type ClinicalMacroCategory,
  loadAllClinicalMacros,
  saveCustomClinicalMacro,
  updateCustomClinicalMacro,
  deleteCustomClinicalMacro,
} from "@/lib/clinical-macros";
import { Button } from "@/components/ui/Button";

export type MacroTextModalProps = {
  isOpen: boolean;
  category?: ClinicalMacroCategory;
  currentFieldText?: string;
  onClose: () => void;
  onSelectMacro: (description: string) => void;
};

export function MacroTextModal({
  isOpen,
  category = "all",
  currentFieldText = "",
  onClose,
  onSelectMacro,
}: MacroTextModalProps) {
  const [macros, setMacros] = useState<ClinicalMacro[]>([]);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedText, setSelectedText] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<ClinicalMacroCategory>(category);

  // Add / Edit Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMacroId, setEditingMacroId] = useState<string | null>(null);
  const [formCode, setFormCode] = useState("");
  const [formCategory, setFormCategory] = useState<ClinicalMacroCategory>("complaints");
  const [formDescription, setFormDescription] = useState("");
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const all = loadAllClinicalMacros();
      setMacros(all);
      setActiveCategory(category);
      setSelectedId(null);
      setSelectedText("");
      setIsFormOpen(false);
      setEditingMacroId(null);
      setSearch("");
      setSaveSuccessMsg(null);
    }
  }, [isOpen, category]);

  const filteredMacros = useMemo(() => {
    return macros.filter((m) => {
      if (activeCategory !== "all") {
        if (activeCategory === "investigations") {
          if (
            m.category !== "investigations" &&
            m.category !== "imaging" &&
            m.category !== "bloodTests"
          ) {
            return false;
          }
        } else if (m.category !== activeCategory && m.category !== "all") {
          return false;
        }
      }
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        m.code.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    });
  }, [macros, activeCategory, search]);

  if (!isOpen) return null;

  const handleSelectMacroItem = (macro: ClinicalMacro) => {
    setSelectedId(macro.id);
    setSelectedText(macro.description);
  };

  const handleApply = () => {
    const textToInsert = selectedText.trim();
    if (textToInsert) {
      onSelectMacro(textToInsert);
      onClose();
    }
  };

  const handleOpenAddForm = () => {
    setEditingMacroId(null);
    setFormCode("");
    setFormCategory(activeCategory === "all" ? "complaints" : activeCategory);
    setFormDescription(currentFieldText.trim() || "");
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (macro: ClinicalMacro, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingMacroId(macro.id);
    setFormCode(macro.code);
    setFormCategory(macro.category);
    setFormDescription(macro.description);
    setIsFormOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCode.trim() || !formDescription.trim()) return;

    if (editingMacroId) {
      const updated = updateCustomClinicalMacro(editingMacroId, {
        code: formCode,
        category: formCategory,
        description: formDescription,
      });
      if (updated) {
        setMacros((prev) => prev.map((m) => (m.id === editingMacroId ? updated : m)));
        if (selectedId === editingMacroId) {
          setSelectedText(updated.description);
        }
        setSaveSuccessMsg(`Updated macro "${updated.code}"`);
      }
    } else {
      const created = saveCustomClinicalMacro({
        code: formCode,
        category: formCategory,
        description: formDescription,
      });
      setMacros((prev) => [created, ...prev]);
      setActiveCategory(created.category);
      setSelectedId(created.id);
      setSelectedText(created.description);
      setSaveSuccessMsg(`Created new macro "${created.code}"`);
    }

    setIsFormOpen(false);
    setEditingMacroId(null);
    setFormCode("");
    setFormDescription("");
    setTimeout(() => setSaveSuccessMsg(null), 3500);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteCustomClinicalMacro(id);
    setMacros((prev) => prev.filter((m) => m.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
      setSelectedText("");
    }
  };

  const handleSaveTextChangesToCustomMacro = () => {
    if (!selectedId) return;
    const currentMacro = macros.find((m) => m.id === selectedId);
    if (!currentMacro || currentMacro.isBuiltIn) return;

    const updated = updateCustomClinicalMacro(selectedId, {
      description: selectedText,
    });
    if (updated) {
      setMacros((prev) => prev.map((m) => (m.id === selectedId ? updated : m)));
      setSaveSuccessMsg(`Saved edits to custom macro "${updated.code}"`);
      setTimeout(() => setSaveSuccessMsg(null), 3000);
    }
  };

  const selectedMacroObj = macros.find((m) => m.id === selectedId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="macro-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative flex flex-col w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* HEADER (Exact Apollo SOM EMR Style) */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400">
              <Icon icon={faFileLines} className="size-4" />
            </div>
            <div>
              <h2 id="macro-modal-title" className="text-base font-bold text-slate-900 dark:text-white">
                Macro Text
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Select, add, or edit clinical macro templates to insert directly into consultation records
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            aria-label="Close"
          >
            <Icon icon={faXmark} className="text-lg" />
          </button>
        </div>

        {/* SUB-HEADER: TABS & SEARCH */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-2.5 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
          {/* Category Tabs */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs overflow-x-auto scrollbar-none">
            {(
              [
                { id: "all", label: "All" },
                { id: "complaints", label: "Complaints" },
                { id: "history", label: "History (HOPI)" },
                { id: "currentMeds", label: "Current Meds" },
                { id: "examination", label: "Examination" },
                { id: "diagnosis", label: "Diagnosis" },
                { id: "imaging", label: "Imaging (MRI/CT/X-Ray)" },
                { id: "bloodTests", label: "Blood Tests (Labs)" },
                { id: "investigations", label: "All Investigations" },
                { id: "procedures", label: "Procedures" },
                { id: "advice", label: "Advice" },
                { id: "plan", label: "Plan" },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-2.5 py-1 rounded font-semibold transition-all cursor-pointer text-xs whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-indigo-600 text-white shadow-2xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[220px]">
            <Icon
              icon={faMagnifyingGlass}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Macro Code or Text..."
              className="w-full h-8 pl-7 pr-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* NOTIFICATION MESSAGE */}
        {saveSuccessMsg && (
          <div className="px-6 py-2 bg-emerald-50 dark:bg-emerald-950/60 border-b border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center justify-between">
            <span>✓ {saveSuccessMsg}</span>
            <button
              type="button"
              onClick={() => setSaveSuccessMsg(null)}
              className="text-emerald-600 hover:text-emerald-800 text-xs"
            >
              ✕
            </button>
          </div>
        )}

        {/* BODY / TABLE */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/50 dark:bg-slate-900/40 space-y-4">
          {/* ADD / EDIT MACRO FORM */}
          {isFormOpen && (
            <form
              onSubmit={handleSaveForm}
              className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 space-y-3 shadow-xs animate-in fade-in duration-150"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300">
                  {editingMacroId ? "✏️ Edit Custom Macro" : "+ Add New Custom Macro"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsFormOpen(false);
                    setEditingMacroId(null);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    Macro Code (e.g. KNEE OA, LUMBAR SPASM, GOUT DIET)
                  </label>
                  <input
                    type="text"
                    required
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    placeholder="e.g. LUMBAR SPONDYLOSIS"
                    className="w-full h-8 px-2.5 text-xs font-mono font-bold uppercase rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    Section Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full h-8 px-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
                  >
                    <option value="complaints">Complaints</option>
                    <option value="history">History of Present Illness (HOPI)</option>
                    <option value="currentMeds">Current Medication</option>
                    <option value="examination">Examination</option>
                    <option value="diagnosis">Diagnosis</option>
                    <option value="imaging">Imaging (MRI, CT, X-Ray, USG)</option>
                    <option value="bloodTests">Blood Tests (Labs / Pathology)</option>
                    <option value="investigations">All Investigations</option>
                    <option value="procedures">Procedures</option>
                    <option value="advice">Advice</option>
                    <option value="plan">Plan</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Full Description Text (Inserted into consultation & editable)
                  </label>
                  {currentFieldText.trim() && !editingMacroId && (
                    <button
                      type="button"
                      onClick={() => setFormDescription(currentFieldText.trim())}
                      className="text-[11px] text-indigo-700 dark:text-indigo-400 hover:underline font-semibold"
                    >
                      Use text currently typed in consultation
                    </button>
                  )}
                </div>
                <textarea
                  required
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Enter the complete medical findings, instructions, or template text..."
                  className="w-full p-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none font-mono"
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="submit"
                  size="sm"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs h-7 px-3"
                >
                  {editingMacroId ? "Update Macro" : "Save Macro"}
                </Button>
              </div>
            </form>
          )}

          {/* MACRO TABLE */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-[10px] uppercase tracking-wider text-slate-600 dark:text-slate-400 font-bold">
                <tr>
                  <th className="py-2 px-3 text-center w-12">Select</th>
                  <th className="py-2 px-3 w-48">Macro Code</th>
                  <th className="py-2 px-4">Description Text</th>
                  <th className="py-2 px-3 text-right w-20">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMacros.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-500">
                      No matching macro text found. Click &quot;+ Add New Macro&quot; below to create one.
                    </td>
                  </tr>
                ) : (
                  filteredMacros.map((macro) => {
                    const isSelected = selectedId === macro.id;
                    return (
                      <tr
                        key={macro.id}
                        onClick={() => handleSelectMacroItem(macro)}
                        className={`transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-indigo-50/90 dark:bg-indigo-950/40"
                            : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        <td className="py-2.5 px-3 text-center">
                          <input
                            type="radio"
                            name="macro-select"
                            checked={isSelected}
                            onChange={() => handleSelectMacroItem(macro)}
                            className="size-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                        <td className="py-2.5 px-3 align-top">
                          <div className="font-bold font-mono text-slate-900 dark:text-white">
                            {macro.code}
                          </div>
                          <span className="inline-block mt-0.5 text-[9px] font-semibold uppercase px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {macro.category}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 align-top leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line text-xs font-medium font-mono">
                          {macro.description}
                        </td>
                        <td className="py-2.5 px-3 align-top text-right">
                          {!macro.isBuiltIn && (
                            <div className="flex items-center justify-end gap-1">
                              <button
                                type="button"
                                onClick={(e) => handleOpenEditForm(macro, e)}
                                className="p-1 text-slate-400 hover:text-indigo-600 transition-colors"
                                title="Edit custom macro definition"
                              >
                                <Icon icon={faPen} className="size-2.5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => handleDelete(macro.id, e)}
                                className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                                title="Delete custom macro"
                              >
                                <Icon icon={faTrashCan} className="size-2.5" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* EDITABLE PREVIEW BOX ON SELECTION (DOCTOR CAN EDIT BEFORE INSERTING) */}
          {selectedId && (
            <div className="p-3.5 bg-white dark:bg-slate-800 rounded-xl border border-indigo-200 dark:border-indigo-800 space-y-2 shadow-xs animate-in fade-in duration-150">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <Icon icon={faPen} className="size-3 text-indigo-600" />
                  <span>Review &amp; Edit Selected Text (Before Inserting):</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  You can also edit this freely in the consultation field after adding
                </span>
              </div>
              <textarea
                value={selectedText}
                onChange={(e) => setSelectedText(e.target.value)}
                rows={3}
                className="w-full text-xs font-mono p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed"
                placeholder="Selected macro text..."
              />
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setEditingMacroId(null);
                    setFormCode(selectedMacroObj ? `${selectedMacroObj.code} CUSTOM` : "CUSTOM MACRO");
                    setFormCategory(selectedMacroObj?.category || (activeCategory === "all" ? "complaints" : activeCategory));
                    setFormDescription(selectedText);
                    setIsFormOpen(true);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  <Icon icon={faPlus} className="size-2.5" />
                  <span>Save this edited text as a new reusable macro</span>
                </button>
                {!selectedMacroObj?.isBuiltIn && (
                  <button
                    type="button"
                    onClick={handleSaveTextChangesToCustomMacro}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    <Icon icon={faFloppyDisk} className="size-2.5" />
                    <span>Update custom macro &quot;{selectedMacroObj?.code}&quot;</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleOpenAddForm}
            className="text-xs font-semibold gap-1.5 border-indigo-200 text-indigo-700 dark:border-indigo-800 dark:text-indigo-400 hover:bg-indigo-50"
          >
            <Icon icon={faPlus} className="size-3" />
            <span>Add New Macro</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onClose}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleApply}
              disabled={!selectedText.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs gap-1.5 shadow-xs cursor-pointer disabled:opacity-40"
            >
              <Icon icon={faCheck} className="size-3" />
              <span>Insert into Consultation</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}