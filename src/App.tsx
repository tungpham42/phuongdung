import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import { InitialData, SiteDataProvider } from "./siteData";

// Admin (Firebase Auth + antd tables) is code-split so visitors never download it.
const AdminApp = React.lazy(() => import("./admin/AdminApp"));

const App: React.FC<{ initialData?: InitialData }> = ({ initialData }) => (
  <Routes>
    <Route
      path="admin/*"
      element={
        <Suspense fallback={null}>
          <AdminApp />
        </Suspense>
      }
    />
    <Route
      element={
        <SiteDataProvider initial={initialData}>
          <AppLayout />
        </SiteDataProvider>
      }
    >
      <Route index element={<Home />} />
      <Route path="thuc-don" element={<Menu />} />
      <Route path="gioi-thieu" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
