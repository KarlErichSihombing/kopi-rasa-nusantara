const roles = [
  { name: "Pelanggan", meta: "Form Survei" },
  { name: "Admin", meta: "Multi Cabang" },
];

export default function RoleStats() {
  return (
    <dl className="mt-8 grid grid-cols-2 border-t border-line pt-6 text-center">
      {roles.map((r) => (
        <div key={r.name}>
          <dt className="text-[11px] font-bold">{r.name}</dt>
          <dd className="mt-1 text-[10px] text-slate-400">{r.meta}</dd>
        </div>
      ))}
    </dl>
  );
}
