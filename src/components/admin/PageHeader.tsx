type Props = {
  title: string;
  description: string;
  badge?: string;
  action?: React.ReactNode;
};

export default function PageHeader({
  title,
  description,
  badge = "Owner · Supervisor",
  action,
}: Props) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            MOV Workspace
          </span>
          <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[9px] font-semibold">
            {badge}
          </span>
        </div>
        <h1 className="mt-3 text-[28px] font-extrabold leading-tight">{title}</h1>
        <p className="mt-1.5 text-[12px] text-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}