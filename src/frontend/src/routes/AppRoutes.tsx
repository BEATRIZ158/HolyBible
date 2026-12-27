import { Route, Routes } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout/MainLayout'
import Bible from '../pages/Bible/Bible'
import Devotionals from '../pages/Devotionals/Devotionals'
import Explore from '../pages/Explore/Explore'
import Favorites from '../pages/Favorites/Favorites'
import Home from '../pages/Home/Home'
import ReadingPlans from '../pages/ReadingPlans/ReadingPlans'
import Settings from '../pages/Settings/Settings'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/biblia" element={<Bible />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/devocionais" element={<Devotionals />} />
        <Route path="/planos-de-leitura" element={<ReadingPlans />} />
        <Route path="/favoritos" element={<Favorites />} />
        <Route path="/configuracoes" element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
