export default function Header() {
  return (
    <div style={{ 
      padding: '1.75rem 1.75rem 1.25rem',
      borderBottom: '1px solid rgba(0, 0, 0, 0.04)'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        marginBottom: '1.25rem'
      }}>
        <span style={{ 
          color: 'rgba(0, 0, 0, 0.25)', 
          fontSize: '0.65rem', 
          letterSpacing: '0.15em',
          fontFamily: 'monospace'
        }}>
          CU
        </span>
        <span style={{ 
          color: 'rgba(0, 0, 0, 0.2)', 
          fontSize: '0.6rem',
          letterSpacing: '0.1em'
        }}>
          NL
        </span>
      </div>

      {/* Profile Image */}
      <div style={{
        width: '72px',
        height: '72px',
        borderRadius: '50%',
        overflow: 'hidden',
        margin: '0 auto 1rem',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
      }}>
        <img 
          src="https://cengizism.com/images/cengiz-ulusoy.jpg" 
          alt="Cengiz Ulusoy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </div>
      
      <h1 style={{ 
        color: 'rgba(0, 0, 0, 0.85)', 
        fontSize: '1.35rem', 
        fontWeight: 500,
        letterSpacing: '-0.01em',
        marginBottom: '0.35rem',
        textAlign: 'center'
      }}>
        Cengiz Ulusoy
      </h1>
      <p style={{ 
        color: 'rgba(0, 0, 0, 0.4)', 
        fontSize: '0.75rem',
        letterSpacing: '0.02em',
        textAlign: 'center'
      }}>
        Technical Software Consultant
      </p>
    </div>
  )
}
