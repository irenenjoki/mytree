import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Heart, User } from "lucide-react";
import { format } from "date-fns";

export default function PersonCard({ person, onClick, size = "default" }) {
  const cardSizes = {
    small: "w-32 h-40",
    default: "w-40 h-60",
    large: "w-60 h-70"
  };

  const imageSizes = {
    small: "w-16 h-16",
    default: "w-20 h-20", 
    large: "w-20 h-24"
  };

  const getAge = () => {
    if (!person.birth_date) return null;
    const birthDate = new Date(person.birth_date);
    const endDate = person.death_date ? new Date(person.death_date) : new Date();
    return Math.floor((endDate - birthDate) / (365.25 * 24 * 60 * 60 * 1000));
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="cursor-pointer"
      onClick={() => onClick(person)}
    >
      <Card 
        className={`${cardSizes[size]} bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 overflow-hidden`}
        style={{ 
          background: 'linear-gradient(145deg, #ffffff 0%, #fefef9 100%)',
          boxShadow: '0 8px 32px rgba(26, 77, 58, 0.1)'
        }}
      >
        <CardContent className="p-4 h-full flex flex-col items-center text-center">
          {/* Profile Image */}
          <div className={`${imageSizes[size]} rounded-full mb-3 overflow-hidden shadow-md border-2`} 
               style={{ borderColor: 'var(--heritage-gold)' }}>
            {person.profile_image ? (
              <img 
                src={person.profile_image} 
                alt={`${person.first_name} ${person.last_name}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div 
                className="w-full h-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--heritage-sage)' }}
              >
                <User className="w-6 h-6 text-white" />
              </div>
            )}
          </div>
      {/* Name */}
          {
          <div className="mb-2">
            <h3 className="font-bold text-sm leading-tight" style={{ color: 'var(--heritage-forest)' }}>
              {person.first_name} {person.last_name}
            </h3>
            {person.maiden_name && (
              <p className="text-xs opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
               {person.maiden_name}
              </p>
            )}
          </div>
          }

          {/* Details 
          
          <div className="flex-1 space-y-0.5">
            {person.birth_date && (
              <div className="flex items-center justify-center gap-1 text-xs" style={{ color: 'var(--heritage-sage)' }}>
                <Calendar className="w-3 h-3" />
                <span>
                  {format(new Date(person.birth_date), "yyyy")}
                  {getAge() && ` (${getAge()}y)`}
                </span>
              </div>
            )}

            {person.birth_place && size !== "small" && (
              <div className="flex items-center justify-center gap-1 text-xs" style={{ color: 'var(--heritage-sage)' }}>
                <MapPin className="w-3 h-3" />
                <span className="truncate">{person.birth_place}</span>
              </div>
            )}

            {person.spouse_id && size !== "small" && (
              <div className="flex items-center justify-center gap-1 text-xs" style={{ color: 'var(--heritage-sage)' }}>
                <Heart className="w-3 h-3" />
                <span>Married</span>
              </div>
            )}
          </div>
            */}        
          {/* Status Badge */}
          {person.death_date ? (
            <Badge 
              variant="outline" 
              className="mt-2 text-xs border-gray-400 text-gray-600"
            >
              {format(new Date(person.birth_date), "yyyy")} - {format(new Date(person.death_date), "yyyy")}
            </Badge>
          ) : (
            <Badge 
              className="mt-0.5 text-xs"
              style={{ backgroundColor: 'var(--heritage-gold)', color: 'var(--heritage-forest)' }}
            >
              Living
            </Badge>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}