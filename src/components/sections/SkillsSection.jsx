const skills = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Three.js'] },
  { category: 'Design', items: ['Figma', 'Design Systems', 'UX Research'] },
  { category: 'Systems', items: ['OAuth / Azure B2C', 'Real-time Data', 'Architecture'] },
]

export default function SkillsSection() {
  return (
    <div>
      {skills.map((group, i) => (
        <div key={group.category} style={{ marginBottom: i < skills.length - 1 ? '1.25rem' : 0 }}>
          <div style={{ 
            color: 'rgba(0, 0, 0, 0.35)', 
            fontSize: '0.6rem',
            letterSpacing: '0.1em',
            marginBottom: '0.6rem',
            textTransform: 'uppercase'
          }}>
            {group.category}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {group.items.map(item => (
              <span key={item} style={{
                padding: '0.4rem 0.7rem',
                background: 'rgba(0, 0, 0, 0.02)',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                borderRadius: '4px',
                color: 'rgba(0, 0, 0, 0.6)',
                fontSize: '0.7rem'
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
