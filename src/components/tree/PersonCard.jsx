import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User } from "lucide-react";
import { format } from "date-fns";

export default function PersonCard({ person, onClick, size = "default" }) {
  const cardSizes = {
    small: "w-14 h-24",
    default: "w-24 h-48",
    large: "w-32 h-56"
  };

  const imageSizes = {
    small: "w-10 h-10",
    default: "w-14 h-14",
    large: "w-20 h-20"
  };

  const getAge = () => {
    if (!person.birth_date) return null;
    const birthDate = new Date(person.birth_date);
    const endDate = person.death_date ? new Date(person.death_date) : new Date();
    return Math.floor((endDate - birthDate) / (365.25 * 24 * 60 * 60 * 1000));
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="cursor-pointer"
      onClick={() => onClick(person)}
    >
      <Card
        className={`${cardSizes[size]} rounded-2xl overflow-hidden border-0 backdrop-blur-md relative`}
        style={{
          background: "linear-gradient(145deg, #fdfbf7 0%, #faf6ea 100%)",
          boxShadow:
            "0 8px 28px rgba(0,0,0,0.08), 0 4px 12px rgba(26, 77, 58, 0.12)",
          border: "1px solid rgba(212, 175, 55, 0.25)"
        }}
      >
        {/* Gold top border accent */}
        <div
          className="absolute top-0 left-0 w-full h-1"
          style={{ background: "var(--heritage-gold)" }}
        ></div>

        <CardContent className="p-4 h-full flex flex-col items-center text-center">
          {/* Profile Image */}
          <div
            className={`${imageSizes[size]} rounded-full mb-3 overflow-hidden shadow-lg border-2`}
            style={{ borderColor: "var(--heritage-gold)", boxShadow: "0 0 0 3px rgba(212,175,55,0.2)" }}
          >
            {person.profile_image ? (
              <img
                src={person.profile_image}
                alt={`${person.first_name} ${person.last_name}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ backgroundColor: "var(--heritage-forest)" }}
              >
                <User className="w-6 h-6 text-white opacity-90" />
              </div>
            )}
          </div>

          {/* Name */}
          <div className="mb-1">
            <h3
              className="font-serif font-semibold text-sm leading-tight tracking-wide"
              style={{ color: "var(--heritage-forest)" }}
            >
              {person.first_name} {person.last_name}
            </h3>
            {person.maiden_name && (
              <p
                className="text-xs opacity-60 font-light italic"
                style={{ color: "var(--heritage-charcoal)" }}
              >
                {person.maiden_name}
              </p>
            )}
          </div>

          {/* Status */}
          {person.death_date ? (
            <Badge
              variant="outline"
              className="mt-2 text-[10px] px-2 py-0.5 border-gray-400 text-gray-700 rounded-sm tracking-wide"
            >
              {format(new Date(person.birth_date), "yyyy")} -
              {format(new Date(person.death_date), "yyyy")}
            </Badge>
          ) : (
            <Badge
              className="mt-0.5 text-[10px] px-2 py-0.5 tracking-wide rounded-sm"
              style={{
                backgroundColor: "var(--heritage-gold)",
                color: "var(--heritage-forest)",
                fontWeight: "600"
              }}
            >
              Living
            </Badge>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
