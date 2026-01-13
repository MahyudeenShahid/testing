import { useState } from 'react'
import Counter from './components/Counter'
import UserForm from './components/UserForm'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('counter')

  const tabs = [
    { id: 'counter', label: 'Counter', icon: '🔢' },
    { id: 'form', label: 'Form', icon: '📝' },
    { id: 'todo', label: 'Todo', icon: '✅' }
  ]

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🧪 React Testing Library Demo</h1>
        <p>Presentation for Software Quality Engineering Class</p>
      </header>

      <nav className="tab-navigation">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            data-testid={`tab-${tab.id}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </nav>

      <main className="app-content">
        {activeTab === 'counter' && (
          <section className="component-section">
            <Counter initialValue={0} />
          </section>
        )}

        {activeTab === 'form' && (
          <section className="component-section">
            <UserForm onSubmit={(data) => console.log('Form submitted:', data)} />
          </section>
        )}

        {activeTab === 'todo' && (
          <section className="component-section">
            <TodoList />
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>📚 <strong>Run tests:</strong> <code>npm test</code></p>
        <p>🎨 <strong>View UI:</strong> <code>npm run test:ui</code></p>
        <p>📊 <strong>Coverage:</strong> <code>npm run test:coverage</code></p>
      </footer>
    </div>
  )
}

export default App

