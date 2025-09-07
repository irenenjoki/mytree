
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { TreePine, Users, Settings, Crown } from "lucide-react";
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
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Family Tree",
    url: createPageUrl("FamilyTree"),
    icon: TreePine,
    description: "View the family heritage"
  },
  {
    title: "All Members",
    url: createPageUrl("Members"),
    icon: Users,
    description: "Browse family members"
  },
  {
    title: "Admin Panel",
    url: createPageUrl("AdminPanel"),
    icon: Settings,
    description: "Manage family data"
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <style>{`
        :root {
          --heritage-forest: #1a4d3a;
          --heritage-gold: #d4af37;
          --heritage-cream: #fefef9;
          --heritage-ivory: #f8f7f2;
          --heritage-charcoal: #2d3748;
          --heritage-sage: #6b8e73;
        }
      `}</style>
      
      <div className="min-h-screen flex w-full" style={{ backgroundColor: 'var(--heritage-cream)' }}>
        <Sidebar className="border-r" style={{ borderColor: 'var(--heritage-sage)' }}>
          <SidebarHeader className="border-b p-6" style={{ borderColor: 'var(--heritage-sage)' }}>
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md"
                style={{ backgroundColor: 'var(--heritage-forest)' }}
              >
                <Crown className="w-6 h-6" style={{ color: 'var(--heritage-gold)' }} />
              </div>
              <div>
                <h2 className="font-bold text-xl" style={{ color: 'var(--heritage-forest)' }}>
                  Heritage Tree
                </h2>
                <p className="text-sm opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                  Family Legacy Manager
                </p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-medium uppercase tracking-wider px-2 py-3" style={{ color: 'var(--heritage-sage)' }}>
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`rounded-xl transition-all duration-300 hover:shadow-md ${
                          location.pathname === item.url 
                            ? 'shadow-md' 
                            : 'hover:bg-white hover:bg-opacity-60'
                        }`}
                        style={{
                          backgroundColor: location.pathname === item.url ? 'var(--heritage-forest)' : 'transparent',
                          color: location.pathname === item.url ? 'white' : 'var(--heritage-charcoal)'
                        }}
                      >
                        <Link to={item.url} className="flex items-center gap-4 px-4 py-3">
                          <item.icon className="w-5 h-5" />
                          <div className="flex-1">
                            <div className="font-medium">{item.title}</div>
                            <div className="text-xs opacity-70">{item.description}</div>
                          </div>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t p-4" style={{ borderColor: 'var(--heritage-sage)' }}>
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--heritage-gold)' }}
              >
                <span className="font-bold text-sm" style={{ color: 'var(--heritage-forest)' }}>
                  F
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate" style={{ color: 'var(--heritage-forest)' }}>
                  Family Admin
                </p>
                <p className="text-xs truncate opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                  Preserving heritage
                </p>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white border-b px-6 py-4 md:hidden shadow-sm" style={{ borderColor: 'var(--heritage-sage)' }}>
            <div className="flex items-center gap-4">
              <SidebarTrigger className="p-2 rounded-lg transition-colors duration-200" />
              <h1 className="text-xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                Mbari Nganga Family Tree
              </h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
