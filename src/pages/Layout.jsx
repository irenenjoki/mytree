import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { TreePine, Users, Settings, Crown, LogOut, Menu } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
  SidebarOverlay, // Import the overlay for mobile behavior
} from "@/components/ui/sidebar";

// --- Navigation Data ---
const navigationItems = [
  {
    title: "Family Tree",
    url: createPageUrl("FamilyTree"),
    icon: TreePine,
    description: "View the family heritage",
  },
  {
    title: "All Members",
    url: createPageUrl("Members"),
    icon: Users,
    description: "Browse family members",
  },
  {
    title: "Admin Panel",
    url: createPageUrl("AdminPanel"),
    icon: Settings,
    description: "Manage family data",
  },
];

// --- Layout Component ---
export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  const activeBgColor = "var(--heritage-forest)";
  const activeTextColor = "var(--heritage-gold)";
  const inactiveTextColor = "var(--heritage-charcoal)";
  const hoverBgColor = "rgba(212, 175, 55, 0.1)"; 

  return (
    <SidebarProvider>
      <style>{`
        /* --- Heritage Theme Custom Properties --- */
        :root {
          --heritage-forest: #1a4d3a;
          --heritage-gold: #d4af37;
          --heritage-cream: #fefef9;
          --heritage-ivory: #f8f7f2;
          --heritage-charcoal: #2d3748;
          --heritage-sage: #48975aff;
          --heritage-burgandy: #800020;
          --font-[Cinzel]: 'Cinzel', serif;

          /* --- Enhanced Styles --- */
          --shadow-regal: 0 4px 10px rgba(0, 0, 0, 0.2);
          --shadow-inset-active: inset 0 2px 8px rgba(0, 0, 0, 0.2);
          --sidebar-width-desktop: 280px; 
        }

        /* Keyframes for subtle pulse/glow on active link */
        @keyframes active-pulse {
            0% { box-shadow: 0 0 0px ${activeBgColor}, var(--shadow-inset-active); }
            50% { box-shadow: 0 0 8px rgba(212, 175, 55, 0.9), var(--shadow-inset-active); }
            100% { box-shadow: 0 0 0px ${activeBgColor}, var(--shadow-inset-active); }
        }
        
        /* Ensure the main element uses the custom width on desktop */
        .sidebar-desktop-width {
            width: var(--sidebar-width-desktop);
            min-width: var(--sidebar-width-desktop);
        }
      `}</style>

      {/* Main Container */}
      <div
        className="min-h-screen flex w-full"
        style={{ backgroundColor: "var(--heritage-cream)" }}
      >
        {/* Mobile Overlay */}
        <SidebarOverlay /> 
        
        {/* Sidebar - Desktop always visible, Mobile hidden by default */}
        <Sidebar
          className="border-r shadow-2xl z-20 sidebar-desktop-width"
          style={{ borderColor: "var(--heritage-sage)", backgroundColor: "var(--heritage-ivory)" }}
        >
          {/* Header - Branding */}
          <SidebarHeader
            className="border-b p-6"
            style={{
              borderColor: "var(--heritage-sage)",
              background: `linear-gradient(180deg, var(--heritage-ivory) 0%, rgba(248, 247, 242, 0.7) 100%)`,
            }}
          >
            <div
              className="flex items-center gap-3 font-[Cinzel] transition-all duration-500 hover:scale-[1.02]"
              style={{
                textShadow: `
                  0 0 12px rgba(212,175,55,1),
                  2px 2px 6px rgba(26,77,58,0.5)
                `,
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 hover:rotate-6"
                style={{
                  backgroundColor: "var(--heritage-forest)",
                  border: `3px double var(--heritage-gold)`, // Double border for regality
                }}
              >
                <Crown className="w-7 h-7" style={{ color: "var(--heritage-gold)" }} />
              </div>
              <div>
                <h2 className="font-bold text-2xl" style={{ color: "var(--heritage-forest)" }}>
                  Mbari Nganga
                </h2>
                <p className="text-sm italic opacity-85" style={{ color: "var(--heritage-charcoal)" }}>
                  Our Family Legacy
                </p>
              </div>
            </div>
          </SidebarHeader>

          {/* Content - Navigation */}
          <SidebarContent className="p-6 overflow-y-auto flex-1">
            <SidebarGroup>
              <SidebarGroupLabel
                className="text-xs font-bold uppercase tracking-widest px-2 py-3 mb-2 border-b"
                style={{
                  color: "var(--heritage-sage)",
                  borderColor: "rgba(72, 151, 90, 0.4)",
                  fontFamily: "var(--font-[Cinzel])",
                }}
              >
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-4"> 
                  {navigationItems.map((item) => {
                    const isActive = location.pathname === item.url;
                    return (
                      <SidebarMenuItem key={item.title}>
                        {/* Styles applied directly to Button which links */}
                        <SidebarMenuButton
                            asChild
                            className={`rounded-xl transition-all duration-500 ease-in-out transform hover:scale-[1.01] hover:shadow-lg w-full ${
                                isActive ? "shadow-lg" : "hover:bg-opacity-50"
                            }`}
                            style={{
                                backgroundColor: isActive ? activeBgColor : "transparent",
                                color: isActive ? activeTextColor : inactiveTextColor,
                                padding: "0", // Remove padding here, add it to the Link
                                border: isActive ? `1px solid ${activeTextColor}` : "1px solid transparent",
                                animation: isActive ? "active-pulse 3s infinite ease-in-out" : "none",
                            }}
                        >
                            <Link 
                                to={item.url} 
                                className="flex items-center gap-4 w-full h-full p-4" // Padding on Link for full area click
                                style={{
                                    backgroundColor: isActive ? 'transparent' : hoverBgColor, // Use gold hover background only when inactive
                                    transition: "background-color 300ms"
                                }}
                            >
                                <item.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? "scale-110" : ""}`} />
                                <div className="flex-1">
                                    <div className="font-extrabold text-base font-[Cinzel]">{item.title}</div>
                                    <div className="text-sm italic opacity-80" style={{ color: isActive ? activeTextColor : "var(--heritage-sage)" }}>
                                        {item.description}
                                    </div>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          {/* Footer - User/Logout */}
          <SidebarFooter
            className="border-t p-4"
            style={{
              borderColor: "var(--heritage-sage)",
              background: `linear-gradient(0deg, rgba(26,77,58,0.05) 0%, var(--heritage-ivory) 100%)`,
            }}
          >
            <Link
              to="/login"
              className="flex items-center gap-3 w-full rounded-xl px-3 py-3 transition-all duration-300 hover:bg-opacity-10 hover:shadow-md"
              style={{
                backgroundColor: "rgba(72, 151, 90, 0.1)",
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shadow-inner"
                style={{
                  backgroundColor: "var(--heritage-gold)",
                  border: `2px solid var(--heritage-forest)`,
                }}
              >
                <span className="font-bold text-sm font-[Cinzel]" style={{ color: "var(--heritage-forest)" }}>
                  FA
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm truncate" style={{ color: "var(--heritage-forest)" }}>
                  Family Admin
                </p>
                <p className="text-xs italic truncate opacity-75" style={{ color: "var(--heritage-charcoal)" }}>
                  Preserving heritage
                </p>
              </div>
              <LogOut className="w-5 h-5 text-gray-500 hover:text-red-700 transition-colors" />
            </Link>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          {/* Mobile Header (Always visible) */}
          <header 
            className="bg-white border-b px-6 py-4 lg:hidden shadow-lg z-10" // Visible only on smaller screens (lg:hidden)
            style={{
              borderColor: "var(--heritage-sage)",
              backgroundColor: "var(--heritage-ivory)",
              borderBottom: `3px solid var(--heritage-gold)`
            }}
          >
            <div className="flex items-center justify-between">
                {/* Trigger uses Menu icon, opens Sidebar on click */}
                <SidebarTrigger className="p-2 rounded-lg transition-colors duration-200 hover:bg-gray-100">
                    <Menu className="w-6 h-6" style={{ color: 'var(--heritage-forest)' }}/>
                </SidebarTrigger>
                
                <h1 className="text-xl font-bold font-[Cinzel] flex-1 text-center" style={{ color: "var(--heritage-forest)" }}>
                    Mbari Nganga
                </h1>
                
                {/* Placeholder for symmetry or future user avatar */}
                <div className="w-10 h-10"></div> 
            </div>
          </header>

          <div className="flex-1 overflow-auto p-8">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}