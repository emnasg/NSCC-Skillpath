export const SkillsSection = ({ title, skills, emptyMessage }) => {
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.15)] rounded-xl p-6">
      <h2 className="text-xl font-black text-black mb-4">{title}</h2>
      {skills && skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="px-4 py-2 bg-[#e4f5fe] border border-[#004780] rounded-lg"
            >
              <p className="text-sm font-bold text-black">{skill.skillName}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-base font-medium text-[rgba(0,0,0,0.4)]">
          {emptyMessage}
        </p>
      )}
    </div>
  );
};
