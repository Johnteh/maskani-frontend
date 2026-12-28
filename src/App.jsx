import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-3 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </>
  )
}
