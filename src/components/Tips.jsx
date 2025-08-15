import React from 'react';

const tips = [
  {
    title: 'Break Tasks into Chunks',
    image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    desc: 'Tackle one small thing at a time to stay focused and avoid overwhelm.'
  },
  {
    title: 'Use the Pomodoro Technique',
    image: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    desc: 'Study for 25 minutes, then take a short break. Repeat for deep focus.'
  },
  {
    title: 'Limit Distractions',
    image: 'https://images.unsplash.com/photo-1617900307989-00798307bd48?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    desc: 'Keep your phone out of reach and find a quiet place to study.'
  }
];

function Tips() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Study Tips</h2>
      <div className="row">
        {tips.map((tip, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div className="card h-100" style={{ backgroundColor: 'var(--card-bg)' }}>
              <img src={tip.image} className="card-img-top" alt={tip.title} />
              <div className="card-body">
                <h5 className="card-title">{tip.title}</h5>
                <p className="card-text">{tip.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tips;
