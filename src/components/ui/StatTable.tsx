export interface StatItem {
  iconSrc: string;
  value: number;
}

interface StatTableProps {
  title: string;
  items: StatItem[];
}

export default function StatTable({ title, items }: StatTableProps) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs uppercase tracking-wide text-slate-500">{title}</p>
      <div className="grid grid-cols-3 gap-2">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-1 rounded-lg bg-slate-700/40 py-2"
          >
            <img
              src={item.iconSrc}
              alt=""
              draggable={false}
              className="w-6 h-6 object-contain select-none"
            />
            <span className="text-slate-200 font-semibold text-sm">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
