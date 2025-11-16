import React, { useState, useEffect } from "react";
import { Person } from "@/api/entities";
import PersonCard from "./PersonCard";
import { motion } from "framer-motion";
import { Users, Heart } from "lucide-react";

export default function FamilyTreeVisualization({ onPersonClick }) {
  const [people, setPeople] = useState([]);
  const [familyTree, setFamilyTree] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFamilyData();
  }, []);

  const loadFamilyData = async () => {
    try {
      const allPeople =  await Person.list();
      setPeople(allPeople);
      buildFamilyTree(allPeople);
    } catch (error) {
      console.error("Error loading family data:", error);
    }
    setLoading(false);
  };

  const buildFamilyTree = (people) => {
    const tree = {};
    const peopleMap = new Map(people.map(p => [p._id, p]));
    const childrenMap = new Map();

    // Map children to their parents
    for (const person of people) {
      const parentId = person.father_id || person.mother_id;
      if (parentId) {
        if (!childrenMap.has(parentId)) {
          childrenMap.set(parentId, []);
        }
        // To handle children linked to either parent, we'll group them under one.
        const primaryParentId = peopleMap.get(person.father_id)?.spouse_id === person.mother_id 
          ? person.father_id 
          : parentId;
        
        if (!childrenMap.has(primaryParentId)) {
          childrenMap.set(primaryParentId, []);
        }
        childrenMap.get(primaryParentId).push(person);
      }
    }
    
    // Find roots (no parents in the dataset)
    const roots = people.filter(p => !p.father_id && !p.mother_id);

    const buildNode = (person) => {
      const spouse = person.spouse_id ? peopleMap.get(person.spouse_id) : null;
      
      let directChildren = childrenMap.get(person._id) || [];
      // If person has a spouse, also get children linked to the spouse
      if (spouse) {
        const spouseChildren = childrenMap.get(spouse.id) || [];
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

   
console.log(" === Treee ==== ",tree)
    setFamilyTree(tree);
  };

  const FamilyNode = ({ node, level = 0 }) => {
    if (!node) return null;
    const hasChildren = node.children && node.children.length > 0;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: level * 0.1 }}
        className="flex flex-col items-center"
      >
        {/* Current Generation (Parents/Spouses) */}
        <div className="flex items-center">
          <PersonCard person={node.person} onClick={onPersonClick} />
          {node.spouse && (
            <>
              {/* Spouse Connector */}
              <div className="flex items-center px-4" style={{ color: 'var(--heritage-gold)' }}>
                <Heart className="w-5 h-5" />
              </div>
              <PersonCard person={node.spouse} onClick={onPersonClick} />
            </>
          )}
        </div>

        {/* Connectors to Children */}
        {hasChildren && (
          <>
            {/* Vertical line down from parents */}
            <div 
              className="w-px h-8 my-2" 
              style={{ background: 'var(--heritage-sage)' }}
            />
            
            {/* Children container */}
            <div className="flex items-start justify-center gap-x-12">
              {node.children.map((childNode, index) => (
                <div key={childNode.person._id} className="flex flex-col items-center relative">
                  {/* Vertical & Horizontal Connectors */}
                  <div className="absolute bottom-full w-full h-8 flex flex-col items-center">
                    <div 
                      className="w-px h-full" 
                      style={{ backgroundColor: 'var(--heritage-sage)' }}
                    />
                    <div 
                      className="absolute top-0 h-px"
                      style={{
                        backgroundColor: 'var(--heritage-sage)',
                        left: index === 0 ? '50%' : '0',
                        right: index === node.children.length - 1 ? '50%' : '0',
                        display: node.children.length === 1 ? 'none' : 'block'
                      }}
                    />
                  </div>
                  <FamilyNode node={childNode} level={level + 1} />
                </div>
              ))}
            </div>
          </>
        )}
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div 
            className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
            style={{ borderColor: 'var(--heritage-forest)' }}
          />
          <p style={{ color: 'var(--heritage-charcoal)' }}>Loading family tree...</p>
        </div>
      </div>
    );
  }

  if (Object.keys(familyTree).length === 0) {
    return (
      <div className="text-center py-16">
        <Users 
          className="w-16 h-16 mx-auto mb-4 opacity-50"
          style={{ color: 'var(--heritage-sage)' }}
        />
        <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--heritage-forest)' }}>
          No Family Data Yet
        </h3>
        <p style={{ color: 'var(--heritage-charcoal)' }}>
          Start building your family tree by adding family members through the admin panel.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-auto py-8">
      <div className="inline-block min-w-full px-8 py-16">
        <div className="flex flex-col items-center space-y-16">
          {Object.values(familyTree).map(root => (
            <FamilyNode key={root.person._id} node={root} />
          ))}
        </div>
      </div>
    </div>
  );
}