import React from "react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MenuDrawer({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-lg p-4">
        <button
          className="mb-4 text-sm font-medium"
          onClick={onClose}
        >
          ← Back
        </button>

        <nav className="space-y-4">
          <button className="block w-full text-left">This is menu</button>
        </nav>
      </div>
    </div>
  );
}
