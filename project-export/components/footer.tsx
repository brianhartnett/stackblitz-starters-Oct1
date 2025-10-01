import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-4">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} SLM Circulators. All rights reserved.</p>
      </div>
    </footer>
  )
}