
import React from 'react';
import { IELTSQuestion } from '../types';

interface QuestionDisplayProps {
  question: IELTSQuestion;
}

const DetailSection: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <div className="mb-4">
    <h3 className="text-md font-semibold text-cyan-400 mb-1">{title}</h3>
    <p className="text-slate-300">{content}</p>
  </div>
);

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({ question }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg w-full h-full overflow-y-auto">
      <div className="mb-4">
        <span className="text-sm font-semibold text-indigo-400 bg-indigo-900/50 px-3 py-1 rounded-full">{question.part}</span>
      </div>
      <h2 className="text-2xl font-bold mb-6 text-white leading-tight">{question.question.split('. ').slice(1).join('. ')}</h2>
      
      <div className="space-y-4">
        <DetailSection title="Từ vựng (Vocabulary)" content={question.vocabulary} />
        <DetailSection title="Cấu trúc (Structure)" content={question.structure} />
        <DetailSection title="Signposts" content={question.signposts} />
        
        <div>
          <h3 className="text-md font-semibold text-cyan-400 mb-2">Câu mẫu (Sample Sentences)</h3>
          <ul className="space-y-3 list-inside">
            {question.sampleSentences.map((sentence, index) => (
              <li key={index} className="text-slate-300 border-l-2 border-cyan-500 pl-4">
                {sentence}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default QuestionDisplay;
