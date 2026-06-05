import Layout from "./Layout.jsx";
import FamilyTree from "./FamilyTree";
import PersonDetails from "./PersonDetails";
import AdminPanel from "./AdminPanel";
import Members from "./Members";
import LoginPage from "./login.jsx";
import RegisterPage from "./register.jsx";
import LandingPage from "./landingpage.jsx";
import Gurantee from "./gurantee.jsx";
import Events from "./events.jsx";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

/* Layout wrapper */
const LayoutWrapper = () => (
  <Layout>
    <Outlet />
  </Layout>
);

export default function Pages() {
  return (
    <Router>
      <Routes>

        {/* ✅ ROUTES WITH SIDEBAR */}
        <Route element={<LayoutWrapper />}>
          <Route path="/FamilyTree" element={<FamilyTree />} />
          <Route path="/PersonDetails" element={<PersonDetails />} />
          <Route path="/AdminPanel" element={<AdminPanel />} />
          <Route path="/Members" element={<Members />} />
          <Route path="/events" element={<Events />} />
        </Route>

        {/*  ROUTES WITHOUT SIDEBAR */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/LandingPage" element={<LandingPage />} />
        <Route path="/Gurantee" element={<Gurantee />} />
      </Routes>
    </Router>
  );
}
