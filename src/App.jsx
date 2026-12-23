/** @format */

// src/App.jsx
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layouts/Layout";
import { BrandsPage, ContactPage, FamilyPage, HomePage } from "./pages/Pages";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path='paints' element={<FamilyPage familyId='paints' />} />
          <Route path='hardware' element={<FamilyPage familyId='hardware' />} />
          <Route path='sanitary' element={<FamilyPage familyId='sanitary' />} />
          <Route path='brands' element={<BrandsPage />} />
          <Route path='contact' element={<ContactPage />} />
          <Route path='*' element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
