const work = [
  { period: 'now', company: 'Blue Radix', role: 'Frontend Architect' },
  { period: '2025', company: 'PhotonFirst', role: 'Frontend Engineer' },
  { period: '2023', company: 'MapXact', role: 'UX Developer' },
  { period: '2022', company: 'JOZ', role: 'UX Designer' },
  { period: '2017', company: 'KPN', role: 'UX Designer' },
]

export default function WorkSection() {
  return (
    <div>
      {work.map((job, i) => (
        <div 
          key={i} 
          style={{ 
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '0.6rem 0',
            borderBottom: i < work.length - 1 ? '1px solid rgba(0, 0, 0, 0.04)' : 'none'
          }}
        >
          <div>
            <div style={{ 
              color: 'rgba(0, 0, 0, 0.75)', 
              fontSize: '0.8rem',
              marginBottom: '0.15rem'
            }}>
              {job.company}
            </div>
            <div style={{ 
              color: 'rgba(0, 0, 0, 0.4)', 
              fontSize: '0.7rem' 
            }}>
              {job.role}
            </div>
          </div>
          <span style={{ 
            color: job.period === 'now' ? 'rgba(0, 0, 0, 0.55)' : 'rgba(0, 0, 0, 0.25)',
            fontSize: '0.65rem',
            fontFamily: 'monospace'
          }}>
            {job.period}
          </span>
        </div>
      ))}
    </div>
  )
}
