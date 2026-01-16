export const StatsCard = ({ icon: Icon, label, value, color = "#0f74dc" }) => {
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.15)] rounded-xl p-6 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        {Icon && <Icon className="w-8 h-8" style={{ color }} />}
        <p className="text-base font-bold text-[rgba(0,0,0,0.6)]">{label}</p>
      </div>
      <p className="text-4xl font-black text-black tracking-tight">{value}</p>
    </div>
  );
};
