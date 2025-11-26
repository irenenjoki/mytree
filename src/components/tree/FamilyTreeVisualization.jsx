import React, { useState, useEffect } from "react";
import { Person } from "@/api/entities";
import PersonCard from "./PersonCard";
import { motion } from "framer-motion";
import { Users, Heart } from "lucide-react";

// Assuming these styles are defined in your global CSS/Tailwind Config:
// --heritage-gold (e.g., #D4AF37)
// --heritage-sage (e.g., #88A288)
// --heritage-forest (e.g., #224322)
// --heritage-charcoal (e.g., #333333)

// **Start of Improved Component**
export default function FamilyTreeVisualization({ onPersonClick }) {
  const [people, setPeople] = useState([]);
  const [familyTree, setFamilyTree] = useState({});
  const [loading, setLoading] = useState(true);

  // ... (loadFamilyData and buildFamilyTree functions remain the same) ...
  useEffect(() => {
    loadFamilyData();
  }, []);

  const loadFamilyData = async () => {
    try {
      // Placeholder for your actual API call
      const allPeople = await Person.list(); 
      setPeople(allPeople);
      buildFamilyTree(allPeople);
    } catch (error) {
      console.error("Error loading family data:", error);
    }
    setLoading(false);
  };

  // Assuming 'Person' entity has properties like _id, father_id, mother_id, spouse_id
  const buildFamilyTree = (people) => {
    const tree = {};
    const peopleMap = new Map(people.map(p => [p._id, p]));
    const childrenMap = new Map();

    // Group children by parent (simplified for example)
    for (const person of people) {
      if (person.father_id) {
        if (!childrenMap.has(person.father_id)) childrenMap.set(person.father_id, []);
        childrenMap.get(person.father_id).push(person);
      }
      if (person.mother_id) {
        if (!childrenMap.has(person.mother_id)) childrenMap.set(person.mother_id, []);
        // Avoid adding the same child twice if parents are a couple.
        // The current buildNode logic handles this by merging later, but a proper
        // tree structure should consolidate children under the *couple* or *primary* parent.
      }
    }
    
    // Determine roots (people with no recorded parents)
    const roots = people.filter(p => !p.father_id && !p.mother_id);

    const buildNode = (person) => {
      const spouse = person.spouse_id ? peopleMap.get(person.spouse_id) : null;
      let directChildren = childrenMap.get(person._id) || [];

      // Merge children from both parents if a spouse exists and is also a parent
      if (spouse) {
        const spouseChildren = childrenMap.get(spouse._id) || [];
        // Consolidate children, removing duplicates if they appear in both lists
        directChildren = [...new Map([...directChildren, ...spouseChildren].map(item => [item._id, item])).values()];
      }
      
      return {
        person,
        spouse,
        children: directChildren.map(child => buildNode(child)).filter(Boolean)
      };
    };

    roots.forEach(root => {
      tree[root._id] = buildNode(root);
    });

    setFamilyTree(tree);
  };

  // **Improved FamilyNode Component**
  const FamilyNode = ({ node, level = 0 }) => {
    if (!node) return null;
    const hasChildren = node.children && node.children.length > 0;
    const linkColor = 'var(--heritage-sage, #88A288)'; // Fallback color

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: level * 0.1 }}
        className="flex flex-col items-center"
      >
        {/* Parent / Couple Display */}
        <div className="flex items-center justify-center gap-8 mb-4">
          <PersonCard person={node.person} onClick={onPersonClick} />

          {node.spouse && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center px-1"
                style={{ color: 'var(--heritage-gold, #D4AF37)' }}
              >
                <Heart className="w-6 h-6 shrink-0" strokeWidth={1.5} />
              </motion.div>
              <PersonCard person={node.spouse} onClick={onPersonClick} />
            </>
          )}
        </div>

        {/* Children Connectors */}
        {hasChildren && (
          <>
            {/* Vertical line connecting to children row */}
            <div className="w-px h-10 my-1" style={{ backgroundColor: linkColor, opacity: 0.8 }} />

            {/* Horizontal line and children nodes */}
            <div className="flex items-start justify-center pt-2 relative">
              
              {/* Horizontal line connecting all children - positioned absolutely or as a background */}
              {/* This technique is simpler for variable-width children */}
              <div 
                  className="absolute top-0 h-px w-full" 
                  style={{ backgroundColor: linkColor, opacity: 0.8, left: 0, right: 0 }} 
              />


              {node.children.map((childNode, index) => (
                <div 
                    key={childNode.person._id} 
                    className="flex flex-col items-center relative mx-8" // Add horizontal margin for spacing
                >
                  {/* Vertical line dropping to the current child node */}
                  <div className="w-px h-3" style={{ backgroundColor: linkColor, opacity: 0.8, marginTop: '-3px' }} /> 
                  
                  <FamilyNode node={childNode} level={level + 1} />
                </div>
              ))}
            </div>
          </>
        )}
      </motion.div>
    );
  };
  // **End of Improved FamilyNode Component**

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div
            className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
            style={{ borderColor: 'var(--heritage-forest, #224322)' }}
          />
          <p style={{ color: 'var(--heritage-charcoal, #333333)' }}>Loading family tree...</p>
        </div>
      </div>
    );
  }

  if (Object.keys(familyTree).length === 0) {
    return (
      <div className="text-center py-16">
        <Users
          className="w-16 h-16 mx-auto mb-4 opacity-40"
          style={{ color: 'var(--heritage-sage, #88A288)' }}
        />
        <h3 className="text-2xl font-serif font-semibold mb-2" style={{ color: 'var(--heritage-forest, #224322)' }}>
          No Family Data Yet
        </h3>
        <p className="text-sm" style={{ color: 'var(--heritage-charcoal, #333333)', opacity: 0.8 }}>
          Start building your family tree by adding family members through the admin panel.
        </p>
      </div>
    );
  }

  // **Outer Container with Enhanced Styling**
  return (
    <div
      className="inline-block min-w-full px-12 py-16 rounded-[2rem] shadow-2xl border-2 transition-all duration-500 ease-in-out"
      style={{
        background: 'linear-gradient(145deg, #ffffff 0%, #fcfaf7 100%)', // Lighter, warmer gradient
        borderColor: 'rgba(212, 175, 55, 0.5)', // Slightly stronger gold border
      }}
    >
      <div className="flex flex-col items-center space-y-16"> {/* Reduced space-y for tighter packing */}
        {Object.values(familyTree).map(root => (
          <FamilyNode key={root.person._id} node={root} />
        ))}
      </div>
    </div>
  );
}