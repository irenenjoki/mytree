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
  const treeRef = useRef(null); // Reference to capture the visualization for export

  const handlePersonClick = (person) => {
    navigate(createPageUrl(`PersonDetails?id=${person._id}`));
  };

  // --- Export Functions ---

  /**
   * Captures the tree by temporarily resetting the CSS transforms 
   * (pan/zoom) in a cloned version to ensure nothing is cut off.
   */
  const exportAsImage = async () => {
    if (!treeRef.current) return;
    
    // Target the inner div that handles the pan/zoom transform
    const innerTree = treeRef.current.querySelector('.absolute.inset-0');
    
    try {
      const canvas = await html2canvas(innerTree || treeRef.current, {
        backgroundColor: "#fefef9",
        useCORS: true,
        scale: 2,
        logging: false,
        onclone: (clonedDoc) => {
          // Reset the transform on the cloned element so it captures the full layout
          const clonedTree = clonedDoc.querySelector('.absolute.inset-0');
          if (clonedTree) {
            clonedTree.style.transform = "none";
            clonedTree.style.position = "relative";
            clonedTree.style.display = "inline-flex";
            clonedTree.style.width = "auto";
            clonedTree.style.height = "auto";
            clonedTree.style.padding = "40px"; // Add some padding for the snapshot
          }
          // Hide zoom controls in the snapshot
          const controls = clonedDoc.querySelector('.z-50');
          if (controls) controls.style.display = "none";
        }
      });

      const link = document.createElement("a");
      link.download = "family-heritage-tree.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Failed to export image:", err);
    }
  };

  const exportAsPDF = async () => {
    if (!treeRef.current) return;
    const innerTree = treeRef.current.querySelector('.absolute.inset-0');

    try {
      const canvas = await html2canvas(innerTree || treeRef.current, { 
        scale: 2,
        useCORS: true,
        onclone: (clonedDoc) => {
          const clonedTree = clonedDoc.querySelector('.absolute.inset-0');
          if (clonedTree) {
            clonedTree.style.transform = "none";
            clonedTree.style.position = "relative";
            clonedTree.style.display = "inline-flex";
          }
          const controls = clonedDoc.querySelector('.z-50');
          if (controls) controls.style.display = "none";
        }
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("l", "mm", "a4"); // Landscape orientation
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("family-heritage-tree.pdf");
    } catch (err) {
      console.error("Failed to export PDF:", err);
    }
  };

  const exportAsGEDCOM = () => {
    const header = [
      "0 HEAD",
      "1 SOUR FAMILY_HERITAGE_APP",
      "1 GEDC",
      "2 VERS 5.5.1",
      "2 FORM LINEAGE-LINKED",
      "1 CHAR UTF-8",
      "0 TRLR"
    ].join("\n");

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
        className="min-h-screen relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)",
        }}
      >
        {/* Subtle decorative corner element */}
        <div
          className="absolute top-0 left-0 w-40 h-44 opacity-40 pointer-events-none"
          style={{
            clipPath: "polygon(0 0, 100% 0, 0 100%)",
            backgroundColor: "var(--heritage-forest, #1a4d3a)",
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
                animation: "fadeInDown 1s ease-out forwards",
              }}
            >
              Our Family Heritage
            </h1>

            <p
              className="text-lg md:text-xl max-w-3xl mx-auto opacity-90 italic relative pt-2"
              style={{
                color: "var(--heritage-charcoal)",
                animation: "fadeInDown 1s ease-out 0.3s forwards",
                opacity: 0,
                borderTop: "1px solid rgba(0,0,0,0.1)",
              }}
            >
              Explore our family tree and discover the rich history of our
              ancestors.
              <br className="hidden sm:inline" />
              Click on any family member to learn more about their life story.
            </p>

            {/* Action Buttons */}
            <div
              className="flex justify-center gap-4 mt-8"
              style={{ animation: "fadeInUp 1s ease-out 0.6s forwards", opacity: 0 }}
            >
              <Button
                onClick={() => navigate(createPageUrl("CreateFamilyTree"))}
                className="bg-[var(--heritage-forest)] hover:bg-[var(--heritage-sage)] text-white shadow-lg px-6 py-3 rounded-full"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add New Tree
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="border-[var(--heritage-forest)] text-[var(--heritage-forest)] hover:bg-[var(--heritage-forest)] hover:text-white shadow-lg px-6 py-3 rounded-full transition-all"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Export Heritage
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white/95 backdrop-blur-sm border-[var(--heritage-sage)]">
                  <DropdownMenuItem onClick={exportAsImage} className="cursor-pointer">
                    <ImageIcon className="w-4 h-4 mr-2 text-slate-600" />
                    Export as Image (PNG)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={exportAsPDF} className="cursor-pointer">
                    <FileText className="w-4 h-4 mr-2 text-slate-600" />
                    Export as Document (PDF)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={exportAsGEDCOM} className="cursor-pointer">
                    <Share2 className="w-4 h-4 mr-2 text-slate-600" />
                    Export Data (GEDCOM)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Family Tree Visualization Container */}
          <div
            ref={treeRef}
            className="p-4 md:p-8 bg-white/70 shadow-2xl rounded-xl transition-all duration-500 hover:shadow-3xl"
            style={{
              borderColor: "var(--heritage-sage)",
              borderWidth: "2px",
              borderStyle: "solid",
              minHeight: "60vh",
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