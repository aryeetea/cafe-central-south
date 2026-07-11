import Nav from './components/Nav'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import GalleryPage from './pages/GalleryPage'
import ReviewsPage from './pages/ReviewsPage'
import VisitPage from './pages/VisitPage'
import useScrollReveal from './hooks/useScrollReveal'
import useHashRoute from './hooks/useHashRoute'

const PAGES = {
  '': HomePage,
  menu: MenuPage,
  gallery: GalleryPage,
  reviews: ReviewsPage,
  visit: VisitPage,
}

export default function App() {
  const route = useHashRoute()
  useScrollReveal(route)
  const Page = PAGES[route] || HomePage

  return (
    <>
      <Nav route={route} />
      <Page />
      <Footer />
    </>
  )
}
