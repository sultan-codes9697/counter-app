import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1d215e 0%, #4ba29e 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'rgba(99, 10, 10, 0.15)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        padding: '50px 60px',
        textAlign: 'center',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        minWidth: '320px'
      }}>
        <h1 style={{ color: 'white', fontSize: '28px', margin: '0' }}>
          Counter App
        </h1>

        <h2 style={{
          color: 'white',
          fontSize: '80px',
          margin: '20px 0'
        }}>
          {count}
        </h2>

        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          marginBottom: '20px'
        }}>
          <button
            onClick={() => setCount(count - 1)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              fontSize: '24px',
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              cursor: 'pointer'
            }}
          >
            −
          </button>

          <button
            onClick={() => setCount(count + 1)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              fontSize: '24px',
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              cursor: 'pointer'
            }}
          >
            +
          </button>

          <button
            onClick={() => setCount(0)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              fontSize: '20px',
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              cursor: 'pointer'
            }}
          >
            ↺
          </button>
        </div>

        <button
          onClick={() => setCount(0)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.7)',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          ↺ Reset to Zero
        </button>

        <footer style={{
          marginTop: '30px',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '12px'
        }}>
          © 2026 Sultan. All rights reserved.
        </footer>
      </div>
    </div>
  )
}

export default App