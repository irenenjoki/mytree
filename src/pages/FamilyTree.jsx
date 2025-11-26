import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import FamilyTreeVisualization from "../components/tree/FamilyTreeVisualization";

// Define a keyframe animation for the header text and a fade-in for the component
const headerAnimation = `
@keyframes fadeInDown {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fadeInUp {
    0% {
        opacity: 0;
        transform: translateY(20px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}
`;

export default function FamilyTree() {
  const navigate = useNavigate();

  const handlePersonClick = (person) => {
    navigate(createPageUrl(`PersonDetails?id=${person._id}`));
  };

  return (
    <>
      {/* Inject animation styles into the DOM for use in Tailwind classes */}
      <style>{headerAnimation}</style>
      
      <div 
        className="min-h-screen relative overflow-hidden" // Added relative and overflow-hidden for background effect
        style={{ 
          background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)' // Soft paper-like background
        }}
      >
        {/* Subtle decorative corner element (optional) */}
        <div 
            className="absolute top-0 right-0 w-44 h-40 opacity-40 pointer-events-none"
            style={{ 
                clipPath: 'polygon(100% 0, 0% 100%, 100% 100%)',
                backgroundColor: 'var(--heritage-forest, #1a4d3a)'
            }}
        />

        <div className="container mx-auto px-6 py-12 md:py-16">
          
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1
              className="text-4xl md:text-6xl font-extrabold font-[Cinzel] mb-4 text-[var(--heritage-forest)] tracking-wider"
              style={{
                textShadow: `
                  0 0 10px rgba(212,175,55,0.7),
                  0 0 20px rgba(212,175,55,0.4),
                  2px 2px 8px rgba(212,175,55,0.8)
                `,
                animation: 'fadeInDown 1s ease-out forwards', // Apply entrance animation
              }}
            >
              Our Family Heritage
            </h1>

            <p 
              className="text-lg md:text-xl max-w-3xl mx-auto opacity-90 italic relative pt-2"
              style={{ 
                color: 'var(--heritage-charcoal)',
                animation: 'fadeInDown 1s ease-out 0.3s forwards', // Delayed entrance animation
                opacity: 0, // Start invisible for animation
                borderTop: '1px solid rgba(0,0,0,0.1)', // Subtle separator line
              }}
            >
              Explore our family tree and discover the rich history of our ancestors. 
              <br className="hidden sm:inline"/>Click on any family member to learn more about their life story.
            </p>
          </div>

          {/* Family Tree Visualization Container */}
          <div 
            className="p-4 md:p-8 bg-white/70 shadow-2xl rounded-xl transition-all duration-500 hover:shadow-3xl"
            style={{ 
              borderColor: 'var(--heritage-sage)',
              borderWidth: '2px', // Add a border for an archival look
              borderStyle: 'solid',
              minHeight: '60vh', // Ensure container has minimum height
              animation: 'fadeInUp 1s ease-out 0.6s forwards', // Delayed entrance animation
              opacity: 0, // Start invisible for animation
            }}
          >
            {/* The visualization component itself will likely handle its own click styles */}
            <FamilyTreeVisualization onPersonClick={handlePersonClick} />
          </div>

        </div>

        {/* Subtle decorative bottom border/shadow */}
        <div 
            className="absolute bottom-0 left-0 w-full h-1 bg-black/5 pointer-events-none"
        />

      </div>
    </>
  );
}