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

    for (const person of people) {
      const parentId = person.father_id || person.mother_id;
      if (parentId) {
        if (!childrenMap.has(parentId)) {
          childrenMap.set(parentId, []);
        }
        const primaryParentId = peopleMap.get(person.father_id)?.spouse_id === person.mother_id 
          ? person.father_id 
          : parentId;
        if (!childrenMap.has(primaryParentId)) {
          childrenMap.set(primaryParentId, []);
        }
        childrenMap.get(primaryParentId).push(person);
      }
    }
    
    const roots = people.filter(p => !p.father_id && !p.mother_id);

    const buildNode = (person) => {
      const spouse = person.spouse_id ? peopleMap.get(person.spouse_id) : null;
      let directChildren = childrenMap.get(person._id) || [];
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
        <div className="flex items-center justify-center gap-6 mb-4">
          <PersonCard person={node.person} onClick={onPersonClick} />

          {node.spouse && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex items-center px-1"
                style={{ color: 'var(--heritage-gold)' }}
              >
                <Heart className="w-6 h-6" />
              </motion.div>
              <PersonCard person={node.spouse} onClick={onPersonClick} />
            </>
          )}
        </div>

        {hasChildren && (
          <>
            <div className="w-px h-10 my-2" style={{ background: 'var(--heritage-sage)', opacity: 0.6 }} />

            <div className="flex items-start justify-center gap-x-16">
              {node.children.map((childNode, index) => (
                <div key={childNode.person._id} className="flex flex-col items-center relative">
                  <div className="absolute bottom-full w-full h-10 flex flex-col items-center">
                    <div className="w-px h-full" style={{ backgroundColor: 'var(--heritage-sage)', opacity: 0.5 }} />
                    <div
                      className="absolute top-0 h-px"
                      style={{
                        backgroundColor: 'var(--heritage-sage)',
                        opacity: 0.5,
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
          className="w-16 h-16 mx-auto mb-4 opacity-40"
          style={{ color: 'var(--heritage-sage)' }}
        />
        <h3 className="text-2xl font-serif font-semibold mb-2" style={{ color: 'var(--heritage-forest)' }}>
          No Family Data Yet
        </h3>
        <p className="text-sm" style={{ color: 'var(--heritage-charcoal)', opacity: 0.8 }}>
          Start building your family tree by adding family members through the admin panel.
        </p>
      </div>
    );
  }

  return (
    <div
      className="inline-block min-w-full px-10 py-16 rounded-3xl shadow-xl border backdrop-blur-md"
      style={{
        background: 'linear-gradient(145deg, #ffffff 0%, #f9f6ef 100%)',
        borderColor: 'rgba(212, 175, 55, 0.3)'
      }}
    >
      <div className="flex flex-col items-center space-y-20">
        {Object.values(familyTree).map(root => (
          <FamilyNode key={root.person._id} node={root} />
        ))}
      </div>
    </div>
  );
}