import React, { useState, useEffect } from "react";
import { Person } from "@/api/entities";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Users, Calendar, MapPin, Heart, User, Group, UserRoundCheck, ArrowRight } from "lucide-react"; // Added ArrowRight for better CTA
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion"; // Added AnimatePresence

// --- Theme Colors (Defined as variables for clarity in the file) ---
// Note: In a real app, these should be in a global CSS or Tailwind config.
const COLORS = {
  FOREST: "hsl(145, 25%, 30%)",   // Dark green/Forest
  SAGE: "hsl(145, 30%, 55%)",     // Lighter Sage green
  GOLD: "hsl(40, 70%, 70%)",      // Warm Gold/Mustard
  BURGUNDY: "hsl(350, 50%, 45%)", // Deep Burgundy/Maroon
  CHARCOAL: "hsl(220, 10%, 30%)", // Dark Gray/Charcoal
  BG_LIGHT: "hsl(40, 10%, 98%)",  // Very light cream/off-white
  BG_DARK: "hsl(40, 5%, 95%)"     // Slightly darker cream
};

// --- Framer Motion Variants ---

// Container for staggered animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1
    }
  }
};

// Individual item animation
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } }
};

// Stats card hover effect
const statHover = {
    scale: 1.03,
    transition: { type: "spring", stiffness: 300 }
};


export default function Members() {
  const navigate = useNavigate();
  const [people, setPeople] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Debounce search term to prevent excessive filtering/re-renders on every keystroke
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300); // 300ms debounce delay

    return () => {
      clearTimeout(timerId);
    };
  }, [searchTerm]);

  useEffect(() => {
    loadPeople();
  }, []);

  const loadPeople = async () => {
    try {
      // Assuming Person.list supports pagination/limit in a real scenario
      const allPeople = await Person.list("-created_date");
      setPeople(allPeople);
    } catch (error) {
      console.error("Error loading people:", error);
    }
    setLoading(false);
  };

  const filteredPeople = people.filter(person => 
    `${person.first_name} ${person.last_name}`.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    person.maiden_name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    person.birth_place?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    person.occupation?.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );

  const handlePersonClick = (person) => {
    // Add a quick visual feedback animation before navigation
    // This is often handled well by the framer-motion item hover, but we can enhance it.
    navigate(createPageUrl(`PersonDetails?id=${person._id}`)); 
  };

  const getAge = (person) => {
    if (!person.birth_date) return null;
    const birthDate = new Date(person.birth_date);
    const endDate = person.death_date ? new Date(person.death_date) : new Date();
    return Math.floor((endDate - birthDate) / (365.25 * 24 * 60 * 60 * 1000));
  };

  // --- Helper Component for Stat Cards ---
  const StatCard = ({ icon: Icon, title, value, color, iconBgColor = 'transparent', iconColor = COLORS.SAGE }) => (
    <motion.div whileHover={statHover}>
      <Card className="shadow-lg border-t-4 border-b-0 border-x-0 transition-all duration-300 overflow-hidden" style={{ borderColor: color }}>
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase font-semibold tracking-wider opacity-70" style={{ color: COLORS.CHARCOAL }}>
              {title}
            </p>
            <p className="text-4xl font-extrabold mt-1" style={{ color: COLORS.FOREST }}>
              {value}
            </p>
          </div>
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center bg-opacity-10"
            style={{ backgroundColor: iconBgColor, color: iconColor }}
          >
            <Icon className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div 
      className="min-h-screen"
      style={{ background: `linear-gradient(135deg, ${COLORS.BG_LIGHT} 0%, ${COLORS.BG_DARK} 100%)` }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-5xl font-extrabold tracking-tight mb-3" style={{ color: COLORS.FOREST }}>
            Family Chronicle
          </h1>
          <p className="text-xl font-light opacity-90" style={{ color: COLORS.CHARCOAL }}>
            A comprehensive list of all members in our heritage tree.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="shadow-xl mb-10 border-2" style={{ borderColor: COLORS.GOLD, backgroundColor: 'white' }}>
            <CardContent className="p-6">
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" 
                  style={{ color: COLORS.SAGE }} />
                <Input
                  placeholder="Search by name, maiden name, birthplace, or occupation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-6 text-base rounded-lg focus:ring-2 focus:ring-offset-2"
                  style={{
                    borderColor: COLORS.SAGE,
                    color: COLORS.CHARCOAL,
                    focusRingColor: COLORS.GOLD
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <StatCard 
            icon={Users} 
            title="Total Members" 
            value={people.length} 
            color={COLORS.FOREST} 
            iconColor={COLORS.FOREST}
            iconBgColor={COLORS.FOREST + '10'}
          />
          
          <StatCard 
            icon={UserRoundCheck} 
            title="Living" 
            value={people.filter(p => !p.death_date).length} 
            color={COLORS.GOLD} 
            iconColor={COLORS.GOLD}
            iconBgColor={COLORS.GOLD + '10'}
          />

          <StatCard 
            icon={Heart} 
            title="Married" 
            value={people.filter(p => p.spouse_id).length} 
            color={COLORS.BURGUNDY} 
            iconColor={COLORS.BURGUNDY}
            iconBgColor={COLORS.BURGUNDY + '10'}
          />

          <StatCard 
            icon={Search} 
            title={searchTerm ? 'Found' : 'Total in List'} 
            value={filteredPeople.length} 
            color={COLORS.SAGE} 
            iconColor={COLORS.SAGE}
            iconBgColor={COLORS.SAGE + '10'}
          />
        </div>

        {/* Members List */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-64"
            >
              <div className="text-center">
                <div 
                  className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
                  style={{ borderColor: COLORS.FOREST }}
                />
                <p className="text-lg font-medium" style={{ color: COLORS.CHARCOAL }}>
                  Tracing the family line...
                </p>
              </div>
            </motion.div>
          ) : filteredPeople.length > 0 ? (
            <motion.div
              key="list"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredPeople.map((person, index) => (
                <motion.div
                  key={person._id}
                  variants={itemVariants}
                >
                  <Card 
                    className="shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer group flex flex-col h-full overflow-hidden border-t-4"
                    onClick={() => handlePersonClick(person)}
                    style={{ borderColor: person.death_date ? COLORS.CHARCOAL + '20' : COLORS.GOLD }}
                  >
                    <CardContent className="p-6 flex-grow flex flex-col">
                      <div className="flex items-start gap-4 mb-4">
                        {/* Profile Image with Ring */}
                        <div 
                            className="w-16 h-16 rounded-full overflow-hidden shadow-lg flex-shrink-0 relative transition-all duration-300 group-hover:scale-105"
                            style={{ border: `3px solid ${person.death_date ? COLORS.CHARCOAL + '50' : COLORS.SAGE}` }}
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
                              style={{ backgroundColor: COLORS.FOREST }}
                            >
                              <User className="w-8 h-8 text-white opacity-80" />
                            </div>
                          )}
                        </div>

                        {/* Name and Maiden Name */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-extrabold text-xl leading-tight transition-colors duration-300 group-hover:text-opacity-90"
                              style={{ color: COLORS.FOREST }}>
                            {person.first_name} {person.last_name}
                          </h3>
                          {person.maiden_name && (
                            <p className="text-sm font-light italic mt-0.5" style={{ color: COLORS.CHARCOAL + '90' }}>
                              née **{person.maiden_name}**
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="space-y-3 pt-3 border-t border-dashed" style={{ borderColor: COLORS.SAGE + '30' }}>
                        {person.birth_date && (
                          <div className="flex items-center gap-3 text-sm" style={{ color: COLORS.SAGE }}>
                            <Calendar className="w-5 h-5 flex-shrink-0" />
                            <div>
                                <span className="font-semibold" style={{ color: COLORS.CHARCOAL }}>Born: </span>
                                {format(new Date(person.birth_date), "MMM d, yyyy")}
                                {getAge(person) && <span className="text-xs ml-1 font-mono italic" style={{ color: COLORS.BURGUNDY }}>({getAge(person)}y)</span>}
                            </div>
                          </div>
                        )}

                        {person.birth_place && (
                          <div className="flex items-center gap-3 text-sm" style={{ color: COLORS.SAGE }}>
                            <MapPin className="w-5 h-5 flex-shrink-0" />
                            <div>
                                <span className="font-semibold" style={{ color: COLORS.CHARCOAL }}>From: </span>
                                <span className="truncate">{person.birth_place}</span>
                            </div>
                          </div>
                        )}

                        {person.occupation && (
                          <div className="flex items-center gap-3 text-sm" style={{ color: COLORS.SAGE }}>
                            <User className="w-5 h-5 flex-shrink-0" />
                            <div>
                                <span className="font-semibold" style={{ color: COLORS.CHARCOAL }}>Career: </span>
                                <span className="italic">{person.occupation}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Status Badges - Placed at the bottom for structure */}
                      <div className="flex gap-2 mt-4 pt-4 border-t" style={{ borderColor: COLORS.CHARCOAL + '10' }}>
                        {person.death_date ? (
                          <Badge 
                            className="text-xs font-semibold px-3 py-1 bg-opacity-10" 
                            style={{ backgroundColor: COLORS.BURGUNDY + '10', color: COLORS.BURGUNDY }}
                          >
                            Died {format(new Date(person.death_date), "yyyy")}
                          </Badge>
                        ) : (
                          <Badge 
                            className="text-xs font-semibold px-3 py-1 shadow-sm"
                            style={{ backgroundColor: COLORS.GOLD, color: COLORS.FOREST }}
                          >
                            <Heart className="w-3 h-3 mr-1 fill-current" />
                            Living
                          </Badge>
                        )}
                        
                        {person.spouse_id && (
                          <Badge 
                            className="text-xs font-semibold px-3 py-1 bg-opacity-10"
                            style={{ backgroundColor: COLORS.SAGE + '10', color: COLORS.FOREST }}
                          >
                            <Group className="w-3 h-3 mr-1" />
                            Married
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                    
                    {/* Hover CTA */}
                    <div 
                        className="p-4 text-center text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                        style={{ backgroundColor: COLORS.SAGE, color: 'white' }}
                    >
                        View Details <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <Search className="w-20 h-20 mx-auto mb-6 opacity-30" style={{ color: COLORS.SAGE }} />
              <h3 className="text-2xl font-bold mb-3" style={{ color: COLORS.FOREST }}>
                {searchTerm ? 'No Family Members Match Your Search' : 'The Chronicle Awaits Its First Entry'}
              </h3>
              <p className="text-lg opacity-80 mb-8 max-w-lg mx-auto" style={{ color: COLORS.CHARCOAL }}>
                {searchTerm 
                    ? 'Refine your search terms for a successful find.' 
                    : 'Start documenting your heritage by adding members through the Admin Panel.'
                }
              </p>
              {!searchTerm && (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    onClick={() => navigate(createPageUrl("AdminPanel"))}
                    className="h-12 px-8 text-lg font-bold shadow-md hover:shadow-lg transition-shadow"
                    style={{ backgroundColor: COLORS.FOREST, color: 'white' }}
                  >
                    Go to Admin Panel
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}