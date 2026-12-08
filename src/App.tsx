import {
  useEffect,
  useState,
} from "react"

import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router"

import Layout from "./components/Layout"

import ChristmasSnow from "./components/seasonal/ChristmasSnow"

import RequireAdmin from "./components/admin/RequireAdmin"

import AdminLoginPage from "./pages/AdminLoginPage"
import AdminPage from "./pages/AdminPage"
import AdminMediaPage from "./pages/AdminMediaPage"
import AdminArtistsPage from "./pages/AdminArtistsPage"

import ImportReviewPage from "./pages/ImportReviewPage"
import AdminEditReviewPage from "./pages/AdminEditReviewPage"
import AdminReviewsPage from "./pages/AdminReviewsPage"

import ImportImpressionPage from "./pages/ImportImpressionPage"
import AdminEditImpressionPage from "./pages/AdminEditImpressionPage"
import AdminImpressionsPage from "./pages/AdminImpressionsPage"

import HomePage from "./pages/HomePage"
import HalloweenHomePage from "./pages/HalloweenHomePage"
import ReviewPage from "./pages/ReviewPage"
import ReviewersPage from "./pages/ReviewersPage"
import ReviewerPage from "./pages/ReviewerPage"

import DiscoverPage from "./pages/DiscoverPage"
import ProductPage from "./pages/ProductPage"
import ProductsPage from "./pages/ProductsPage"
import BrandPage from "./pages/BrandPage"
import BrandsPage from "./pages/BrandsPage"
import ArtistPage from "./pages/ArtistPage"
import GenrePage from "./pages/GenrePage"
import NotFoundPage from "./pages/NotFoundPage"
import ImpressionsPage from "./pages/ImpressionsPage"
import ImpressionPage from "./pages/ImpressionPage"
import JoinPage from "./pages/JoinPage"
import ForBrandsPage from "./pages/ForBrandsPage"
import AboutPage from "./pages/AboutPage"
import ExplorePage from "./pages/ExplorePage"

import {
  getSeasonalTheme,
} from "./lib/siteSettings"

import "./styles/halloween.css"
import "./styles/christmas.css"

import {
  SeasonalThemeProvider,
} from "./context/SeasonalThemeContext"

function App() {
  const location =
    useLocation()

  const [
    seasonalTheme,
    setSeasonalTheme,
  ] =
    useState<"none" | "halloween" | "christmas">(
      "none",
    )

  useEffect(() => {
    let active = true

    async function loadSeasonalTheme() {
      const theme =
        await getSeasonalTheme()

      if (active) {
        setSeasonalTheme(theme)
      }
    }

    void loadSeasonalTheme()

    return () => {
      active = false
    }
  }, [])

  const halloweenMode =
    seasonalTheme === "halloween"

  const halloweenActive =
    halloweenMode &&
    !location.pathname.startsWith(
      "/admin",
    )
  
  const christmasActive =
    seasonalTheme === "christmas" &&
    !location.pathname.startsWith(
      "/admin",
    )

  return (
    <SeasonalThemeProvider
      seasonalTheme={seasonalTheme}
    >
      <div
        className={
          halloweenActive
            ? "halloween"
            : christmasActive
              ? "christmas"
              : undefined
        }
      >

      {christmasActive && <ChristmasSnow />}
      
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              halloweenMode
                ? <HalloweenHomePage />
                : <HomePage />
            }
          />
          <Route path="/discover" element={<Navigate to="/reviews" replace />} />
          <Route path="/reviews" element={<DiscoverPage />} />
          <Route path="/reviews/:slug" element={<ReviewPage />} />
          <Route path="/impressions" element={<ImpressionsPage />} />
          <Route path="/impressions/:slug" element={<ImpressionPage />} />
          <Route path="/gear" element={<ProductsPage />} />
          <Route path="/gear/:slug" element={<ProductPage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/brands/:slug" element={<BrandPage />} />
          <Route path="/members" element={<ReviewersPage />} />
          <Route path="/members/:slug" element={<ReviewerPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/artists" element={<Navigate to="/explore" replace />} />
          <Route path="/genres" element={<Navigate to="/explore?view=genres" replace />} />
          <Route path="/artists/:slug" element={<ArtistPage />} />
          <Route path="/genres/:slug" element={<GenrePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/for-brands" element={<ForBrandsPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route element={<RequireAdmin />}>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/media" element={<AdminMediaPage />} />
            <Route path="/admin/artists" element={<AdminArtistsPage />} />
            <Route path="/admin/reviews" element={<AdminReviewsPage />} />
            <Route path="/admin/reviews/:id/edit" element={<AdminEditReviewPage />} />
            <Route path="/admin/impressions" element={<AdminImpressionsPage />} />
            <Route path="/admin/impressions/:id/edit" element={<AdminEditImpressionPage />} />
            <Route path="/admin/import" element={<ImportReviewPage />} />
            <Route path="/admin/import-impression" element={<ImportImpressionPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </div>
  </SeasonalThemeProvider>
  )
}

export default App