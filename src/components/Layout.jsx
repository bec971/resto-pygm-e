import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ScrollToHash from './ScrollToHash.jsx'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-espresso">
      <ScrollToHash />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
