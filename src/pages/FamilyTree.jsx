import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import FamilyTreeVisualization from "../components/tree/FamilyTreeVisualization";
import { Button } from "@/components/ui/button";
import { Plus, Download, FileText, Image as ImageIcon, Share2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// Define a keyframe animations for the enhanced header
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
@keyframes lineGrow {
  0% { width: 0; }
  100% { width: 100%; }
}
`;

export default function FamilyTree() {
  const navigate = useNavigate();
  const treeRef = useRef(null);

  const handlePersonClick = (person) => {
    navigate(createPageUrl(`PersonDetails?id=${person._id}`));
  };

  // --- Export Functions ---

  const exportAsImage = async () => {
    if (!treeRef.current) return;
    const innerTree = treeRef.current.querySelector('.absolute.inset-0');
    try {
      const canvas = await html2canvas(innerTree || treeRef.current, {
        backgroundColor: "#fefef9",
        useCORS: true,
        scale: 2,
        onclone: (clonedDoc) => {
          const clonedTree = clonedDoc.querySelector('.absolute.inset-0');
          if (clonedTree) {
            clonedTree.style.transform = "none";
            clonedTree.style.position = "relative";
            clonedTree.style.display = "inline-flex";
            clonedTree.style.padding = "100px";
          }
          const controls = clonedDoc.querySelector('.z-50');
          if (controls) controls.style.display = "none";
        }
      });
      const link = document.createElement("a");
      link.download = "family-heritage.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error(err);
    }
  };

  const exportAsPDF = async () => {
    if (!treeRef.current) return;
    const innerTree = treeRef.current.querySelector('.absolute.inset-0');
    try {
      const canvas = await html2canvas(innerTree || treeRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("l", "mm", "a4"); 
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("family-heritage.pdf");
    } catch (err) {
      console.error(err);
    }
  };

  const exportAsGEDCOM = () => {
    const header = ["0 HEAD", "1 SOUR FAMILY_HERITAGE_APP", "1 GEDC", "2 VERS 5.5.1", "2 FORM LINEAGE-LINKED", "1 CHAR UTF-8", "0 TRLR"].join("\n");
    const blob = new Blob([header], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "family-heritage.ged";
    link.click();
  };

  return (
    <>
      <style>{headerAnimation}</style>

      <div
        className="min-h-screen relative overflow-hidden bg-[#fefef9]"
        style={{ background: "linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)" }}
      >
        {/* Subtle decorative corner element */}
        <div
          className="absolute top-0 left-0 w-40 h-44 opacity-40 pointer-events-none"
          style={{
            clipPath: "polygon(0 0, 100% 0, 0 100%)",
            backgroundColor: "#1a4d3a",
          }}
        />

        <div className="container mx-auto px-6 py-12 md:py-16">
          
          {/* Enhanced Header Row */}
          <div 
            className="flex flex-col md:flex-row items-baseline justify-between gap-6 mb-10"
            style={{ animation: "fadeInDown 1s ease-out forwards" }}
          >
            <div className="relative group">
              <h1
                className="text-4xl md:text-6xl font-extrabold font-[Cinzel] tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1a4d3a] via-[#2d5a4a] to-[#1a4d3a]"
                style={{ filter: "drop-shadow(0px 2px 2px rgba(0,0,0,0.15))" }}
              >
                Our Family Heritage
              </h1>
              {/* Animated decorative gold underline */}
              <div 
                className="h-1 mt-1 bg-gradient-to-r from-[#d4af37] to-transparent rounded-full"
                style={{ animation: "lineGrow 1.5s ease-out forwards" }}
              />
            </div>

            {/* Action Buttons: Small and Sleek */}
            <div className="flex items-center gap-3">
              <Button
                onClick={() => navigate(createPageUrl("CreateFamilyTree"))}
                size="sm"
                className="bg-[#1a4d3a] hover:bg-[#2d5a4a] text-white shadow-md rounded-full px-5 py-2 transition-all hover:scale-105 active:scale-95 text-xs font-bold h-9"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Tree
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-[#1a4d3a] text-[#1a4d3a] border-2 hover:bg-[#1a4d3a] hover:text-white shadow-md rounded-full px-5 py-2 transition-all hover:scale-105 active:scale-95 text-xs font-bold h-9"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export Heritage
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-white/95 backdrop-blur-sm border-slate-200 p-2 rounded-xl shadow-2xl">
                  <DropdownMenuItem onClick={exportAsImage} className="cursor-pointer py-2 px-3 rounded-lg hover:bg-slate-50">
                    <ImageIcon className="w-4 h-4 mr-2 text-slate-600" />
                    <span className="text-sm font-semibold">Export as Image (PNG)</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={exportAsPDF} className="cursor-pointer py-2 px-3 rounded-lg hover:bg-slate-50">
                    <FileText className="w-4 h-4 mr-2 text-slate-600" />
                    <span className="text-sm font-semibold">Export as Document (PDF)</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={exportAsGEDCOM} className="cursor-pointer py-2 px-3 rounded-lg hover:bg-slate-50">
                    <Share2 className="w-4 h-4 mr-2 text-slate-600" />
                    <span className="text-sm font-semibold">Export Data (GEDCOM)</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <p
            className="text-lg text-slate-600 italic max-w-2xl mb-12 border-l-4 border-[#d4af37]/40 pl-4 py-1"
            style={{
              animation: "fadeInDown 1s ease-out 0.3s forwards",
              opacity: 0,
            }}
          >
            Explore our family tree and discover the rich history of our ancestors.
            <br className="hidden sm:inline" />
            Click on any family member to learn more about their life story.
          </p>

          {/* Family Tree Visualization Container */}
          <div
            ref={treeRef}
            className="p-2 md:p-4 bg-white/70 shadow-2xl rounded-xl border-2 border-[#88A288]/20 transition-all duration-500 hover:shadow-3xl overflow-hidden"
            style={{
              minHeight: "75vh",
              animation: "fadeInUp 1s ease-out 0.6s forwards",
              opacity: 0,
            }}
          >
            <FamilyTreeVisualization onPersonClick={handlePersonClick} />
          </div>
        </div>

        {/* Subtle decorative bottom border/shadow */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-black/5 pointer-events-none" />
      </div>
    </>
  );
}