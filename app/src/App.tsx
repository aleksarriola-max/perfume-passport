import { BrowserRouter, Route, Routes } from "react-router";
import { MotionConfig } from "motion/react";
import { CatalogueProvider } from "./state/catalogue";
import { LibraryProvider } from "./state/library";
import { Layout } from "./components/Layout";
import { CatalogueGate } from "./components/StateScreens";
import { Discover } from "./pages/Discover";
import { PassportPage } from "./pages/PassportPage";
import { Collection } from "./pages/Collection";
import { HowItWorks } from "./pages/HowItWorks";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CatalogueProvider>
        <LibraryProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<CatalogueGate><Discover /></CatalogueGate>} />
                <Route path="p/:id" element={<CatalogueGate><PassportPage /></CatalogueGate>} />
                <Route path="collection" element={<CatalogueGate><Collection /></CatalogueGate>} />
                <Route path="how-it-works" element={<HowItWorks />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </LibraryProvider>
      </CatalogueProvider>
    </MotionConfig>
  );
}
