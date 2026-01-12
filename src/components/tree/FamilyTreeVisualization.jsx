// src/components/tree/FamilyTreeVisualization.jsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Person } from "@/api/entities";
import PersonCard from "./PersonCard";
import { Heart, Users, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

export default function FamilyTreeVisualization({ onPersonClick }) {
  const [familyTree, setFamilyTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const [collapsedNodes, setCollapsedNodes] = useState(new Set());

  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0 });

  const linkColor = "#88A288";

  /* -------------------- Load Family Data -------------------- */
  useEffect(() => {
    loadFamilyData();
  }, []);

  const loadFamilyData = async () => {
    try {
      const allPeople = await Person.list();
      buildFamilyTree(allPeople);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const buildFamilyTree = (people) => {
    const peopleMap = new Map(people.map(p => [p._id, p]));
    const childrenMap = new Map();

    people.forEach(p =>
      p.relationships?.forEach(r => {
        if (r.type.includes("child")) {
          if (!childrenMap.has(p._id)) childrenMap.set(p._id, []);
          childrenMap.get(p._id).push(r.person_id);
        }
      })
    );

    const rendered = new Set();

    const buildNode = (id) => {
      if (rendered.has(id)) return null;
      const person = peopleMap.get(id);
      if (!person) return null;

      const spouseRel = person.relationships?.find(r =>
        ["spouse", "partner"].includes(r.type) && !r.type.includes("ex")
      );
      const spouse = spouseRel ? peopleMap.get(spouseRel.person_id) : null;

      rendered.add(id);
      if (spouse) rendered.add(spouse._id);

      const childIds = new Set([
        ...(childrenMap.get(id) || []),
        ...(spouse ? childrenMap.get(spouse._id) || [] : [])
      ]);

      const rawChildren = [...childIds]
        .map(cid => buildNode(cid))
        .filter(Boolean);

      return {
        id,
        person,
        spouse,
        children: collapsedNodes.has(id) ? [] : rawChildren,
        hasChildren: rawChildren.length > 0,
        isCollapsed: collapsedNodes.has(id),
      };
    };

    const childSet = new Set();
    people.forEach(p =>
      p.relationships?.forEach(r => r.type.includes("child") && childSet.add(r.person_id))
    );

    setFamilyTree(
      people
        .filter(p => !childSet.has(p._id))
        .map(p => buildNode(p._id))
        .filter(Boolean)
    );
  };

  useEffect(() => {
    if (!loading) loadFamilyData();
  }, [collapsedNodes]);

  const toggleCollapse = (id) => {
    setCollapsedNodes(prev => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  };
useEffect(() => {
  const container = containerRef.current;
  if (!container) return;
  const bounds = container.getBoundingClientRect();
  // estimate scale to fit horizontal width
  const estimatedWidth = familyTree.length * 700; // approx width per root
  const newScale = Math.min(1, bounds.width / estimatedWidth);
  setScale(newScale);
}, [familyTree]);

  /* -------------------- Zoom / Pan -------------------- */
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    setScale(s => Math.max(0.4, Math.min(3, s * (e.deltaY > 0 ? 0.9 : 1.1))));
  }, []);

  const handleMouseDown = (e) => {
    // Start panning only if not clicking on a PersonCard or interactive element
    if (e.target.closest(".person-card-wrapper, button")) return;
    setIsPanning(true);
    panStartRef.current = { x: e.clientX - translateX, y: e.clientY - translateY };
  };

  const handleMouseMove = (e) => {
    if (isPanning) {
      setTranslateX(e.clientX - panStartRef.current.x);
      setTranslateY(e.clientY - panStartRef.current.y);
    }
  };

  const handleMouseUp = () => setIsPanning(false);

  /* -------------------- Family Node -------------------- */
  const FamilyNode = ({ node }) => (
    <div className="flex flex-col items-center relative">
      {/* Couple Group */}
      <div className="relative border-2 rounded-2xl px-8 pt-8 pb-10" style={{ borderColor: linkColor }}>
        <div className="flex items-center gap-10">
          <div className="shadow-xl rounded-xl person-card-wrapper">
            <PersonCard person={node.person} onClick={onPersonClick} />
          </div>

          {node.spouse && (
            <>
              <Heart className="w-8 h-8" fill="#e89a9a" stroke="#d47a7a" />
              <div className="shadow-xl rounded-xl person-card-wrapper">
                <PersonCard person={node.spouse} onClick={onPersonClick} />
              </div>
            </>
          )}
        </div>

        {node.hasChildren && !node.isCollapsed && (
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[3px] h-10" style={{ backgroundColor: linkColor }} />
        )}
      </div>

      {/* Children */}
      {node.hasChildren && (
        <div className="mt-10 w-full flex flex-col items-center">
          <button
            onClick={(e) => {
              e.stopPropagation(); // prevent panning
              toggleCollapse(node.id);
            }}
            className="mb-6 text-lg font-semibold underline opacity-90 hover:opacity-100"
          >
            {node.isCollapsed ? "Expand lineage" : "Collapse lineage"}
          </button>

          {!node.isCollapsed && (
            <>
              <div className="relative w-full h-[3px]" style={{ backgroundColor: linkColor }} />
              <div className="flex gap-24 mt-10">
                {node.children.map(child => (
                  <div key={child.id} className="relative">
                    <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-[3px] h-10" style={{ backgroundColor: linkColor }} />
                    <FamilyNode node={child} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );

  /* -------------------- Render -------------------- */
  if (loading) return <div className="h-screen flex items-center justify-center">Loading…</div>;

  if (!familyTree.length)
    return (
      <div className="text-center py-32">
        <Users className="w-24 h-24 mx-auto opacity-30" />
        <p className="mt-6">Add family members to begin.</p>
      </div>
    );

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-[#f4f5f2]"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{ cursor: isPanning ? "grabbing" : "grab" }}
    >
      {/* Zoom / Reset Controls */}
      <div className="absolute top-6 right-6 bg-white rounded-xl shadow-lg p-2 flex flex-col gap-2 z-50">
        <button onClick={() => setScale(s => s * 1.2)}><ZoomIn /></button>
        <button onClick={() => setScale(s => s / 1.2)}><ZoomOut /></button>
        <button onClick={() => { setScale(1); setTranslateX(0); setTranslateY(0); }}><Maximize2 /></button>
      </div>

      {/* Family Tree */}
      <div
        className="absolute inset-0 flex justify-center items-start pt-12"
        style={{ transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`, transformOrigin: "top center" }}
      >
        <div className="flex gap-40">
          {familyTree.map((root, i) => (
            <FamilyNode key={i} node={root} />
          ))}
        </div>
      </div>
    </div>
  );
}
