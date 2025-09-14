import React, { useState } from 'react'
import Modal from './components/Modal'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Modal Popup Example</h1>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Hello, I am a modal!</h2>
        <p>You can close me by clicking outside or the close button.</p>
      </Modal>
    </div>
  )
}
