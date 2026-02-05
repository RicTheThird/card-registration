import React from "react";

type Props = {
  title: string;
  onMenuClick?: () => void;
};

export default function Header({ title, onMenuClick }: Props) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="flex h-14 items-center px-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="mr-3 md:hidden"
          aria-label="Open menu"
        >
          <div className="space-y-1">
            <div className="h-0.5 w-6 bg-black" />
            <div className="h-0.5 w-6 bg-black" />
            <div className="h-0.5 w-6 bg-black" />
          </div>
        </button>

        <h1 className="text-base font-semibold">{title}</h1>

        <div className="ml-auto hidden md:flex gap-4">
          <button className="text-sm font-medium">This is menu</button>
        </div>
      </div>
    </header>
  );
}
