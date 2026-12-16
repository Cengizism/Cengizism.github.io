const tags = ['React', 'TypeScript', 'Next.js', 'Three.js', 'Figma']

export default function AboutSection() {
  return (
    <div>
      <p style={{ 
        color: 'rgba(0, 0, 0, 0.55)', 
        fontSize: '0.8rem',
        lineHeight: 1.75,
        marginBottom: '1.5rem'
      }}>
        UX Design and Frontend Engineering, combined. 
        I build real-time data experiences and enterprise 
        systems with care for both users and code.
      </p>

      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '0.4rem',
        marginBottom: '1.5rem'
      }}>
        {tags.map(tag => (
          <span key={tag} style={{
            padding: '0.35rem 0.65rem',
            background: 'rgba(0, 0, 0, 0.03)',
            borderRadius: '4px',
            color: 'rgba(0, 0, 0, 0.5)',
            fontSize: '0.65rem',
            letterSpacing: '0.02em'
          }}>
            {tag}
          </span>
        ))}
      </div>

      <div style={{ 
        color: 'rgba(0, 0, 0, 0.25)', 
        fontSize: '0.65rem',
        fontFamily: 'monospace'
      }}>
        <div>10+ years experience</div>
        <div>Eindhoven, Netherlands</div>
      </div>
    </div>
  )
}
