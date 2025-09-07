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
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-current to-current bg-clip-text"
            style={{ color: 'var(--heritage-forest)' }}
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
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border" 
             style={{ borderColor: 'var(--heritage-sage)' }}>
          <FamilyTreeVisualization onPersonClick={handlePersonClick} />
        </div>
      </div>
    </div>
  );
}