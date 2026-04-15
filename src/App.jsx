import Footer from './components/Footer'
import Hero from './components/Hero'
import Location from './components/Location'
import Products from './components/Products'
import Story from './components/Story'
import Why from './components/Why'
import Experience from './components/Experience'

function App() {
  return (
    <div className="bg-[var(--color-off-white)] text-[var(--color-text)]">
      <Hero />
      <main>
        <Story />
        <Products />
        <Why />
        <Experience />
        <Location />
      </main>
      <Footer />
    </div>
  )
}

export default App
