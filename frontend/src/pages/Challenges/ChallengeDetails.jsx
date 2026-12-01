import React from 'react';
import SEO from '../../components/SEO/SEO';

export function ChallengeDetails({ challenge, onBack, onJoin }) {
  if (!challenge) return null;
  return (
    <div className="p-6 space-y-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
      <SEO 
        title={`${challenge.title} | Challenge`}
        description={challenge.description || `Participate in the ${challenge.title} challenge on AlfaKidz and earn rewards!`}
        keywords={`${challenge.title}, ${challenge.category || 'learning'}, kids challenge, AlfaKidz`}
        image={challenge.image}
        schemaType="Course"
        schemaData={{
          title: challenge.title,
          description: challenge.description
        }}
      />
      <button onClick={onBack} className="text-xs font-bold text-slate-500 hover:text-slate-700">&larr; Back to Challenges</button>
      <h2 className="text-2xl font-black text-slate-800">{challenge.title}</h2>
      <p className="text-xs text-slate-600 leading-relaxed">{challenge.description}</p>
      <button onClick={() => onJoin && onJoin(challenge)} className="bg-[#5B5FEF] hover:bg-indigo-600 text-white px-6 py-3 rounded-2xl font-extrabold text-xs shadow-md transition-all">
        Join Challenge
      </button>
    </div>
  );
}

export default ChallengeDetails;
