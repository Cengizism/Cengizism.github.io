const contacts = [
  { label: 'email', value: 'hello@cengizism.com' },
  { label: 'linkedin', value: '/in/cengiz-ulusoy' },
  { label: 'github', value: '@cengizism' },
  { label: 'web', value: 'cengizism.com' },
]

export default function ContactSection() {
  return (
    <div>
      <p style={{ 
        color: 'rgba(0, 0, 0, 0.45)', 
        fontSize: '0.75rem',
        marginBottom: '1.5rem',
        lineHeight: 1.6
      }}>
        Open for projects and collaborations.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {contacts.map(item => (
          <div 
            key={item.label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ 
              color: 'rgba(0, 0, 0, 0.3)', 
              fontSize: '0.65rem',
              fontFamily: 'monospace'
            }}>
              {item.label}
            </span>
            <span style={{ 
              color: 'rgba(0, 0, 0, 0.6)', 
              fontSize: '0.75rem'
            }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
