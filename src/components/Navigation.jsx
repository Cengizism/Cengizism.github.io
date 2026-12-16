const sections = ['about', 'skills', 'work', 'contact']

export default function Navigation({ activeSection, setActiveSection }) {
  return (
    <div style={{ 
      display: 'flex',
      borderBottom: '1px solid rgba(0, 0, 0, 0.04)'
    }}>
      {sections.map(section => (
        <button
          key={section}
          onClick={() => setActiveSection(section)}
          style={{
            flex: 1,
            padding: '0.75rem 0',
            background: 'transparent',
            border: 'none',
            borderBottom: activeSection === section 
              ? '1px solid rgba(0, 0, 0, 0.6)' 
              : '1px solid transparent',
            color: activeSection === section 
              ? 'rgba(0, 0, 0, 0.75)' 
              : 'rgba(0, 0, 0, 0.3)',
            fontSize: '0.65rem',
            letterSpacing: '0.08em',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            marginBottom: '-1px'
          }}
        >
          {section}
        </button>
      ))}
    </div>
  )
}
