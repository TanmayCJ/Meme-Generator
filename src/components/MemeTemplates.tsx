import React from 'react';

interface MemeTemplateProps {
  onSelectTemplate: (imageUrl: string) => void;
}

const MemeTemplates: React.FC<MemeTemplateProps> = ({ onSelectTemplate }) => {
  const templates = [
    {
      id: 1,
      name: 'Drake Hotline Bling',
      url: 'https://i.imgflip.com/30b1gx.jpg',
    },
    {
      id: 2,
      name: 'Two Buttons',
      url: 'https://i.imgflip.com/1g8my4.jpg',
    },
    {
      id: 3,
      name: 'Distracted Boyfriend',
      url: 'https://i.imgflip.com/1ur9b0.jpg',
    },
    {
      id: 4,
      name: 'Running Away Balloon',
      url: 'https://i.imgflip.com/261o3j.jpg',
    },
    {
      id: 5,
      name: 'Change My Mind',
      url: 'https://i.imgflip.com/24y43o.jpg',
    },
    {
      id: 6,
      name: 'Expanding Brain',
      url: 'https://i.imgflip.com/1jwhww.jpg',
    },
  ];

  return (
    <div className="templates-container">
      <h2>Popular Templates</h2>
      <div className="templates-grid">
        {templates.map((template) => (
          <div key={template.id} className="template-item" onClick={() => onSelectTemplate(template.url)}>
            <img src={template.url} alt={template.name} />
            <p>{template.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemeTemplates;