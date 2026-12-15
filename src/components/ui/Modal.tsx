import type { ReactNode } from "react";

interface ModalProps {
  title: string;
  children?: ReactNode;
}

export default function Modal({ title, children }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm bg-slate-800 rounded-2xl shadow-xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-center text-slate-100">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
