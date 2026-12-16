interface HelpRowProps {
  sprite: string;
  value?: string;
}

export default function HelpRow({ sprite, value }: HelpRowProps) {
  return (
    <span className="flex items-center gap-1.5">
      <img
        src={sprite}
        alt=""
        className="w-5 h-5 object-contain"
        draggable={false}
      />
      {value && <span className="text-slate-200 font-semibold">{value}</span>}
    </span>
  );
}
