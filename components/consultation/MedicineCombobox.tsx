"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import {
  filterDrugSuggestions,
  formatDrugDefaultsSummary,
  normalizeDrugName,
  type DrugSuggestion,
} from "@/lib/drug-catalog";
import { searchDrugCatalogOnline } from "@/actions/drug-catalog";
import {
  isFavoriteMedicine,
  loadFavoriteMedicines,
  loadRecentMedicines,
  toggleFavoriteMedicine,
} from "@/lib/prescription-favorites";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Field, FieldLabel } from "@/components/ui/shadcn/field";
import { Input } from "@/components/ui/shadcn/input";

type MedicineComboboxProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  /** Fired when a catalog/favorite/recent chip is chosen (not free typing). */
  onSelectMedicine?: (suggestion: DrugSuggestion) => void;
  /** Fired when Enter is pressed to submit/add the medicine. */
  onSubmit?: () => void;
  suggestions: DrugSuggestion[];
  loading?: boolean;
  favorites?: string[];
  onFavoritesChange?: (favorites: string[]) => void;
};

type BrowseItem = {
  id: string;
  name: string;
  badge: string;
  suggestion: DrugSuggestion;
};

function formatBrowseHint(suggestion: DrugSuggestion): string {
  const parts: string[] = [];
  const defaultSummary = formatDrugDefaultsSummary(suggestion.defaults);
  if (defaultSummary) {
    parts.push(defaultSummary);
  }
  return parts.join(" · ");
}

function uniqueByName(items: BrowseItem[]): BrowseItem[] {
  const seen = new Set<string>();
  const result: BrowseItem[] = [];
  for (const item of items) {
    const key = normalizeDrugName(item.name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

function suggestionFromName(
  name: string,
  suggestions: DrugSuggestion[],
  idPrefix: string,
  index: number
): DrugSuggestion {
  const match = suggestions.find(
    (item) => normalizeDrugName(item.name) === normalizeDrugName(name)
  );
  if (match) return match;
  return {
    id: `${idPrefix}-${index}`,
    name,
    source: "clinic",
    usageCount: 0,
    defaults: {},
  };
}

export function MedicineCombobox({
  name,
  value,
  onChange,
  onSelectMedicine,
  onSubmit,
  suggestions,
  loading = false,
  favorites: controlledFavorites,
  onFavoritesChange,
}: MedicineComboboxProps) {
  const generatedId = useId();
  const inputId = `${generatedId}-medicine`;
  const listboxId = `${generatedId}-listbox`;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [internalFavorites, setInternalFavorites] = useState<string[]>([]);
  const [recents, setRecents] = useState<string[]>([]);

  const favorites = controlledFavorites ?? internalFavorites;
  const [serverMatches, setServerMatches] = useState<DrugSuggestion[]>([]);

  useEffect(() => {
    setInternalFavorites(loadFavoriteMedicines());
    setRecents(loadRecentMedicines());
  }, []);

  useEffect(() => {
    const trimmed = value.trim();
    if (trimmed.length < 2) {
      setServerMatches([]);
      return;
    }

    const timer = setTimeout(() => {
      void searchDrugCatalogOnline(trimmed)
        .then((items) => {
          setServerMatches(items || []);
        })
        .catch(() => {});
    }, 180);

    return () => clearTimeout(timer);
  }, [value]);

  const allSuggestions = useMemo(() => {
    if (serverMatches.length === 0) return suggestions;
    const seen = new Set(suggestions.map((s) => s.id));
    const combined = [...suggestions];
    for (const item of serverMatches) {
      if (!seen.has(item.id)) {
        combined.push(item);
      }
    }
    return combined;
  }, [suggestions, serverMatches]);

  const query = value.trim();
  const catalogMatches = useMemo(
    () => filterDrugSuggestions(allSuggestions, value, 12),
    [allSuggestions, value]
  );

  const browseItems = useMemo(() => {
    if (query) {
      const items = catalogMatches.map((suggestion) => ({
        id: suggestion.id,
        name: suggestion.name,
        badge:
          suggestion.source === "clinic"
            ? suggestion.usageCount > 0
              ? `Clinic · ${suggestion.usageCount}`
              : "Clinic"
            : "Common",
        suggestion,
      }));

      const hasExactMatch = items.some(
        (it) => normalizeDrugName(it.name) === normalizeDrugName(query)
      );

      if (!hasExactMatch) {
        items.unshift({
          id: `custom-query-${query}`,
          name: query,
          badge: "Use Typed",
          suggestion: {
            id: `custom-${Date.now()}`,
            name: query,
            source: "clinic" as const,
            usageCount: 0,
            defaults: {},
          },
        });
      }

      return items;
    }

    const favoriteItems: BrowseItem[] = favorites.map((item, index) => ({
      id: `fav-${index}`,
      name: item,
      badge: "Favorite",
      suggestion: suggestionFromName(item, suggestions, "fav", index),
    }));
    const recentItems: BrowseItem[] = recents.map((item, index) => ({
      id: `recent-${index}`,
      name: item,
      badge: "Recent",
      suggestion: suggestionFromName(item, suggestions, "recent", index),
    }));
    const frequentClinic: BrowseItem[] = suggestions
      .filter((item) => item.source === "clinic" && item.usageCount > 0)
      .slice(0, 6)
      .map((item) => ({
        id: item.id,
        name: item.name,
        badge: `Used ${item.usageCount}×`,
        suggestion: item,
      }));

    return uniqueByName([
      ...favoriteItems,
      ...recentItems,
      ...frequentClinic,
    ]).slice(0, 12);
  }, [catalogMatches, favorites, query, recents, suggestions]);

  useEffect(() => {
    setActiveIndex(0);
  }, [value, open, browseItems.length]);

  function commitSelection(suggestion: DrugSuggestion) {
    onChange(suggestion.name);
    onSelectMedicine?.(suggestion);
    setOpen(false);
  }

  function handleToggleFavorite(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    const trimmed = value.trim();
    if (!trimmed) return;
    const next = toggleFavoriteMedicine(trimmed);
    setInternalFavorites(next);
    onFavoritesChange?.(next);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        browseItems.length ? (current + 1) % browseItems.length : 0
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        browseItems.length
          ? (current - 1 + browseItems.length) % browseItems.length
          : 0
      );
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      if (open && browseItems[activeIndex]) {
        commitSelection(browseItems[activeIndex].suggestion);
      } else if (value.trim()) {
        commitSelection({
          id: `custom-${Date.now()}`,
          name: value.trim(),
          source: "clinic" as const,
          usageCount: 0,
          defaults: {},
        });
        onSubmit?.();
      } else if (!open && value.trim()) {
        onSubmit?.();
      }
      return;
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const activeOptionId =
    open && browseItems[activeIndex]
      ? `${listboxId}-option-${activeIndex}`
      : undefined;
  const starred = isFavoriteMedicine(value, favorites);

  return (
    <div className={cn("relative", open && "z-50")}>
      <div className="relative flex items-center">
        <Input
          id={inputId}
          name={name}
          value={value}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTimeout(() => setOpen(false), 200);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search catalog, favorites, or type a medicine name..."
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          className="h-8 pr-16 text-xs font-semibold text-slate-900 dark:text-white"
        />
        {value.trim() ? (
          <button
            type="button"
            className={cn(
              "absolute right-1.5 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold transition-colors cursor-pointer",
              starred
                ? "bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300"
                : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
            aria-label={starred ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={starred}
            onMouseDown={(event) => event.preventDefault()}
            onClick={handleToggleFavorite}
          >
            <Icon
              icon={faStar}
              className={cn("size-2.5", starred && "fill-amber-500 text-amber-500")}
              aria-hidden
            />
            <span>{starred ? "Saved" : "Star"}</span>
          </button>
        ) : null}
      </div>

        {open && (
          <div
            id={listboxId}
            role="listbox"
            aria-label="Medicine suggestions"
            className="absolute inset-x-0 top-[calc(100%+0.25rem)] z-50 max-h-72 overflow-y-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg"
          >
            {loading ? (
              <p className="px-3 py-2 text-sm text-muted-foreground">
                Loading medicine dictionary…
              </p>
            ) : browseItems.length > 0 ? (
              <>
                {!query ? (
                  <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Favorites · Recent · Clinic
                  </p>
                ) : null}
                {browseItems.map((item, index) => (
                  <button
                    key={item.id}
                    id={`${listboxId}-option-${index}`}
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    tabIndex={-1}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm cursor-pointer",
                      index === activeIndex
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      commitSelection(item.suggestion);
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={(event) => {
                      event.preventDefault();
                      commitSelection(item.suggestion);
                    }}
                  >
                    <span className="min-w-0 truncate">
                      <span className="flex items-center gap-1.5 truncate">
                        <span className="block truncate font-medium">{item.name}</span>
                        {item.suggestion.category ? (
                          <span className="shrink-0 inline-flex items-center rounded-sm bg-muted/80 px-1.5 py-0.5 text-[9px] font-semibold text-muted-foreground uppercase tracking-wider">
                            {item.suggestion.category}
                          </span>
                        ) : null}
                      </span>
                      {item.suggestion.genericName &&
                      normalizeDrugName(item.suggestion.genericName) !== normalizeDrugName(item.name) ? (
                        <span className="mt-0.5 block truncate text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                          Salt: {item.suggestion.genericName}
                        </span>
                      ) : null}
                      {formatBrowseHint(item.suggestion) ? (
                        <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                          {formatBrowseHint(item.suggestion)}
                        </span>
                      ) : null}
                    </span>
                    {item.badge ? (
                      <span className="shrink-0 flex items-center text-xs text-muted-foreground">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                ))}
              </>
            ) : (
              <p className="px-3 py-2 text-sm text-muted-foreground">
                {query
                  ? "New medicine — it will be remembered after you save."
                  : "No favorites yet. Search the catalog or star a medicine."}
              </p>
            )}
          </div>
        )}
      </div>
  );
}
