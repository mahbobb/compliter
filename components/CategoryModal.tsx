'use client';

import { useState } from "react";
import { CATEGORY_GROUPS, CategoryGroup, LeafCategory, OperationType } from "@/data/categories";

export type CategorySelection = {
  groupId: string;
  groupLabel: string;
  leafId: string;
  leafLabel: string;
  operationId?: string;
  operationLabel?: string;
  label: string;
};

export default function CategoryModal({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (selection: CategorySelection) => void;
}) {
  const [openGroupId, setOpenGroupId] = useState<string>("immobilier");
  const [activeLeaf, setActiveLeaf] = useState<{ group: CategoryGroup; leaf: LeafCategory } | null>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
      <div className="h-full w-full max-w-sm bg-white shadow-xl flex flex-col">
        {/* Header */}
        <div className="px-4 py-4 border-b flex items-center justify-between">
          <div className="font-semibold">Sélectionner la catégorie</div>
          <button onClick={onClose} className="text-xl leading-none">✕</button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {/* Accordions */}
          {!activeLeaf && (
            <div className="divide-y">
              {CATEGORY_GROUPS.map((g) => {
                const isOpen = openGroupId === g.id;
                return (
                  <div key={g.id}>
                    <button
                      onClick={() => setOpenGroupId(isOpen ? "" : g.id)}
                      className={"w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 " + (isOpen ? "bg-gray-50" : "")}
                    >
                      <div className="flex items-center gap-3 font-medium">
                        <span className="text-lg">{g.icon}</span>
                        <span>{g.label}</span>
                      </div>
                      <span className="text-gray-500">{isOpen ? "▲" : "▼"}</span>
                    </button>

                    {isOpen && (
                      <div className="py-2">
                        {g.children.map((leaf) => (
                          <button
                            key={leaf.id}
                            onClick={() => {
                              if (leaf.operations?.length) {
                                setActiveLeaf({ group: g, leaf });
                                return;
                              }
                              onSelect({
                                groupId: g.id,
                                groupLabel: g.label,
                                leafId: leaf.id,
                                leafLabel: leaf.label,
                                label: `${g.label} → ${leaf.label}`,
                              });
                              onClose();
                            }}
                            className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-base">{leaf.icon ?? "•"}</span>
                              <span className="text-sm font-medium text-gray-900">{leaf.label}</span>
                            </div>
                            <span className="text-gray-500">›</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Immobilier op selection */}
          {activeLeaf && (
            <div className="divide-y">
              <button
                onClick={() => setActiveLeaf(null)}
                className="w-full px-4 py-3 text-left text-sm text-blue-600 hover:bg-blue-50"
              >
                ← Retour
              </button>

              {(activeLeaf.leaf.operations ?? []).map((op: OperationType) => (
                <button
                  key={op.id}
                  onClick={() => {
                    const niceLabel =
                      op.id === "vente" ? `${activeLeaf.leaf.label} à vendre` :
                      op.id === "location" ? `${activeLeaf.leaf.label} à louer` :
                      `${activeLeaf.leaf.label} → ${op.label}`;

                    onSelect({
                      groupId: activeLeaf.group.id,
                      groupLabel: activeLeaf.group.label,
                      leafId: activeLeaf.leaf.id,
                      leafLabel: activeLeaf.leaf.label,
                      operationId: op.id,
                      operationLabel: op.label,
                      label: niceLabel,
                    });
                    onClose();
                    setActiveLeaf(null);
                  }}
                  className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-medium">{op.label}</span>
                  <span className="text-gray-500">›</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
