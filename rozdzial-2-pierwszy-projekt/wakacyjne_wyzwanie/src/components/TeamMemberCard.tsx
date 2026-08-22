import React from "react";

interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  skills: string[];
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ name, role, bio, skills }) => {
  return (

    <div className="text-white flex flex-col md:flex-row items-center md:items-start gap-6 p-6 border border-green-700 rounded-xl bg-emerald-300 shadow-xl max-w-2xl text-white">
      {/* Avatar */}
      <div className="w-16 h-16 bg-blue-600 text-white flex items-center justify-center rounded-full text-xl font-bold shrink-0">
        {name.charAt(0)}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 gap-4 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold text-green-900">{name}</h3>
          <p className="text-base text-green-950 font-medium">{role}</p>
          <p className="text-sm text-green-900 mt-1">{bio}</p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="bg-green-100 text-green-900 px-3 py-1 rounded-full text-sm font-medium">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamMemberCard;