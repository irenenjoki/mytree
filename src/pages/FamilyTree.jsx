import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import FamilyTreeVisualization from "../components/tree/FamilyTreeVisualization";

export default function FamilyTree() {
  const navigate = useNavigate();

  const handlePersonClick = (person) => {
    navigate(createPageUrl(`PersonDetails?id=${person._id}`));
  };

  return (
    <div 
      className="min-h-screen"
      style={{ 
        background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)'
      }}
    >
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
       <h1
  className="text-4xl md:text-5xl font-bold font-[Cinzel] mb-4 text-[var(--heritage-forest)]"
  style={{
    textShadow: `
      0 0 10px rgba(212,175,55,0.9),
      0 0 20px rgba(212,175,55,0.6),
      2px 2px 6px rgba(212,175,55,0.9)
    `
  }}
>
  Our Family Heritage
</h1>

          <p 
            className="text-lg md:text-xl max-w-2xl mx-auto opacity-80"
            style={{ color: 'var(--heritage-charcoal)' }}
          >
            Explore our family tree and discover the rich history of our ancestors. 
            Click on any family member to learn more about their life story.
          </p>
        </div>

        {/* Family Tree */}
        <div className="" 
             style={{ borderColor: 'var(--heritage-sage)' }}>
          <FamilyTreeVisualization onPersonClick={handlePersonClick} />
        </div>
      </div>
    </div>
  );
}