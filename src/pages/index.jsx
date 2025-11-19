import Layout from "./Layout.jsx";

import FamilyTree from "./FamilyTree";

import PersonDetails from "./PersonDetails";

import AdminPanel from "./AdminPanel";

import Members from "./Members";
import LoginPage from "./login.jsx";
import RegisterPage from "./register.jsx";
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    FamilyTree: FamilyTree,
    
    PersonDetails: PersonDetails,
    
    AdminPanel: AdminPanel,
    
    Members: Members,
    LoginPage: LoginPage,
    RegisterPage: RegisterPage,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const noLayoutRoutes = ["/login", "/register"];

    const useLayout = !noLayoutRoutes.includes(location.pathname);

    return (
        <>
            {useLayout ? (
                <Layout>
                    <Routes>
                        <Route path="/" element={<FamilyTree />} />
                        <Route path="/FamilyTree" element={<FamilyTree />} />
                        <Route path="/PersonDetails" element={<PersonDetails />} />
                        <Route path="/AdminPanel" element={<AdminPanel />} />
                        <Route path="/Members" element={<Members />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                    </Routes>
                </Layout>
            ) : (
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Routes>
            )}
        </>
    );
}

  

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}