import { Routes, Route } from 'react-router-dom'
import Mainlayout from './layout/Mainlayout'
import Home from './components/page/home/Home'
import About from './components/page/about/About'
import CustomButton from './components/custom/CustomButton'
import Lorem from './components/lorem/Lorem'
import Contact from './components/page/contact/Contact'
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Mainlayout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/lorem" element={<Lorem />} />
      </Route>
    </Routes>
  )
}