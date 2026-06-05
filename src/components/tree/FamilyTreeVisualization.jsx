import React, { useState, useEffect, useRef, useCallback } from "react";
import { Person } from "@/api/entities";
import PersonCard from "./PersonCard";
import { Heart, HeartCrack, Users, ZoomIn, ZoomOut, Maximize2, ChevronDown, ChevronUp, SlidersHorizontal, RotateCcw } from "lucide-react";

export default function FamilyTreeVisualization({ onPersonClick }) {
  const [familyTree, setFamilyTree] = useState([]);
  const [allPeople, setAllPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [collapsedNodes, setCollapsedNodes] = useState(new Set());
  
  // Filtering States
  const [maxGenerations, setMaxGenerations] = useState(5);
  const [showDirectOnly, setShowDirectOnly] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.5); // Default zoom out to accommodate larger nodes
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
      const data = await Person.list();
      setAllPeople(data);
      
      const childrenMap = new Map();
      data.forEach(p =>
        p.relationships?.forEach(r => {
          if (r.type.includes("child")) {
            if (!childrenMap.has(p._id)) childrenMap.set(p._id, []);
            childrenMap.get(p._id).push(r.person_id);
          }
        })
      );
      
      const initialCollapsed = new Set();
      data.forEach(p => {
        if (childrenMap.has(p._id)) initialCollapsed.add(p._id);
      });
      
      setCollapsedNodes(initialCollapsed);
      buildFamilyTree(data, initialCollapsed);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!loading) buildFamilyTree(allPeople, collapsedNodes);
  }, [collapsedNodes, maxGenerations, showDirectOnly, allPeople, loading]);

  const buildFamilyTree = (people, currentCollapsed) => {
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

    const buildNode = (id, currentDepth = 1) => {
      if (rendered.has(id) || currentDepth > maxGenerations) return null;
      const person = peopleMap.get(id);
      if (!person) return null;

      // UPDATED LOGIC: Look for any romantic partner (current or former) 
      // to ensure they are rendered together in the same connection box
      const spouseRel = person.relationships?.find(r =>
        ["spouse", "partner", "ex_spouse", "divorced"].includes(r.type.toLowerCase())
      );
      
      const spouse = spouseRel ? peopleMap.get(spouseRel.person_id) : null;

      rendered.add(id);
      if (spouse) rendered.add(spouse._id);

      const childIds = new Set([
        ...(childrenMap.get(id) || []),
        ...(spouse ? childrenMap.get(spouse._id) || [] : [])
      ]);

      const rawChildren = [...childIds]
        .map(cid => buildNode(cid, currentDepth + 1))
        .filter(Boolean);

      return {
        id,
        person,
        spouse,
        children: rawChildren,
        hasChildren: rawChildren.length > 0,
        isCollapsed: currentCollapsed.has(id),
      };
    };

    const childSet = new Set();
    people.forEach(p =>
      p.relationships?.forEach(r => r.type.includes("child") && childSet.add(r.person_id))
    );

    // Filter for root nodes (people who are not listed as anyone's child)
    setFamilyTree(
      people
        .filter(p => !childSet.has(p._id))
        .map(p => buildNode(p._id))
        .filter(Boolean)
    );
  };

  const toggleCollapse = (id) => {
    setCollapsedNodes(prev => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  };

  /* -------------------- Zoom / Pan -------------------- */
  const handleWheel = useCallback((e) => {
    if (e.ctrlKey) {
        e.preventDefault();
        setScale(s => Math.max(0.1, Math.min(3, s * (e.deltaY > 0 ? 0.9 : 1.1))));
    }
  }, []);

  const handleMouseDown = (e) => {
    if (e.target.closest(".person-card-wrapper, button, input")) return;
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
  const FamilyNode = ({ node }) => {
    // Determine if the couple is currently married or divorced/ex-partners
    const spouseRel = node.person.relationships?.find(r => 
      node.spouse && r.person_id === node.spouse._id && 
      ["spouse", "partner", "ex_spouse", "divorced"].includes(r.type.toLowerCase())
    );

    // Precise check for divorce state
    const isDivorced = spouseRel?.type.toLowerCase().includes("ex") || 
                       spouseRel?.type.toLowerCase().includes("divorced");

    return (
      <div className="flex flex-col items-center relative">
        <div 
          className="relative border-4 rounded-[20px] p-20 bg-white shadow-2xl transition-all" 
          style={{ borderColor: `${linkColor}66` }}
        >
          <div className="flex items-center gap-16">
            <div className="shadow-2xl rounded-2xl person-card-wrapper transition-transform hover:scale-[1.55] scale-150 mx-10">
              <PersonCard person={node.person} onClick={onPersonClick} />
            </div>
            
            {node.spouse && (
              <>
                <div className="flex flex-col items-center gap-4 px-4 min-w-[140px]">
                  {isDivorced ? (
                    <>
                      <HeartCrack className="w-16 h-16" fill="#e89a9a" stroke="#d47a7a" />
                      <span className="text-sm uppercase tracking-widest text-slate-500 font-black">DIVORCED</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-16 h-16" fill="#e89a9a" stroke="#d47a7a" />
                      <span className="text-sm uppercase tracking-widest text-slate-500 font-black">MARRIED</span>
                    </>
                  )}
                </div>
                <div className="shadow-2xl rounded-2xl person-card-wrapper transition-transform hover:scale-[1.55] scale-150 mx-10">
                  <PersonCard person={node.spouse} onClick={onPersonClick} />
                </div>
              </>
            )}
          </div>

          {node.hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleCollapse(node.id);
              }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 active:scale-95 z-20 border-4 border-white" 
              style={{ backgroundColor: 'var(--heritage-gold, #C5A059)' }}
            >
              {node.isCollapsed ? <ChevronDown size={36} strokeWidth={3} /> : <ChevronUp size={36} strokeWidth={3} />}
            </button>
          )}
        </div>

        {node.hasChildren && !node.isCollapsed && (
          <div className="w-[6px] h-28" style={{ backgroundColor: linkColor }} />
        )}

        {node.hasChildren && !node.isCollapsed && (
          <div className="flex flex-col items-center w-full">
            <div className="h-[6px] w-full" style={{ backgroundColor: linkColor }} />
            <div className="flex gap-40 mt-16">
              {node.children.map(child => (
                <div key={child.id} className="relative flex flex-col items-center">
                  <div className="w-[6px] h-16" style={{ backgroundColor: linkColor }} />
                  <FamilyNode node={child} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  /* -------------------- Render -------------------- */
  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#f8f9f7]">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-orange-500 rounded-full animate-spin mb-4"></div>
        <div className="font-bold text-lg text-slate-600 tracking-tight uppercase">Loading your history...</div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-[#f3f4f1]"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{ cursor: isPanning ? "grabbing" : "grab" }}
    >
      {/* ZOOM & VIEW CONTROLS */}
      <div className="absolute top-1/2 -translate-y-1/2 right-8 flex flex-col gap-4 z-50">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-3 flex flex-col gap-2">
          <button className="p-4 hover:bg-slate-100 rounded-2xl transition-colors" onClick={() => { setScale(0.5); setTranslateX(0); setTranslateY(0); }} title="Reset View">
            <RotateCcw size={24} className="text-slate-600" />
          </button>
          <div className="h-px bg-slate-100 mx-2" />
          <button className="p-4 hover:bg-slate-100 rounded-2xl transition-colors" onClick={() => setScale(s => s * 1.2)}><ZoomIn size={24} className="text-slate-600"/></button>
          <button className="p-4 hover:bg-slate-100 rounded-2xl transition-colors" onClick={() => setScale(s => s / 1.2)}><ZoomOut size={24} className="text-slate-600"/></button>
          <div className="h-px bg-slate-100 mx-2" />
          <button className="p-4 hover:bg-slate-100 rounded-2xl transition-colors" onClick={() => setScale(1.0)}><Maximize2 size={24} className="text-slate-600"/></button>
        </div>
      </div>

      {/* TREE CANVAS */}
      <div
        className="absolute inset-0 flex justify-center items-start pt-48"
        style={{ 
          transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`, 
          transformOrigin: "top center",
          transition: isPanning ? 'none' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <div className="flex gap-80 pb-96">
          {familyTree.length > 0 ? (
            familyTree.map((root, i) => <FamilyNode key={i} node={root} />)
          ) : (
            <div className="flex flex-col items-center opacity-30 mt-32">
              <Users size={120} strokeWidth={1} />
              <p className="mt-6 font-black tracking-[0.3em] uppercase text-sm">No family data found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}