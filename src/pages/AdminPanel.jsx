import React, { useState, useEffect, useCallback } from "react";
import { Person } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search, Users, Edit, Trash2, BookText } from "lucide-react"; 
import PersonForm from "../components/admin/PersonForm";
import PersonCard from "../components/tree/PersonCard";
import { motion, AnimatePresence } from "framer-motion";

// --- Helper Component: Animated Stat Card Icon (Unchanged, included for completeness) ---
const AnimatedStatIcon = ({ icon, bg, iconText, iconTextColor }) => (
  <motion.div
    initial={{ scale: 0, rotate: -180 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ type: "spring", stiffness: 260, damping: 20 }}
    className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg flex-shrink-0"
    style={{
      backgroundColor: bg,
      boxShadow: `0 8px 15px rgba(0, 0, 0, 0.15), 0 0 20px ${bg.replace(')', ', 0.5)')}`,
    }}
  >
    {icon || (
      <span
        className="text-xl font-bold"
        style={{ color: iconTextColor || 'var(--heritage-forest)' }}
      >
        {iconText}
      </span>
    )}
  </motion.div>
);

// --- Main AdminPanel Component ---
export default function AdminPanel() {
  const [people, setPeople] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingPerson, setEditingPerson] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadPeople = useCallback(async () => {
    try {
      setLoading(true);
      const allPeople = await Person.list("-updated_date,first_name");
      setPeople(allPeople);
    } catch (error) {
      console.error("Failed to load family members:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPeople();
  }, [loadPeople]);

  const handleSubmit = async (personData) => {
    try {
      if (editingPerson) {
        await Person.update(editingPerson._id, personData);
      } else {
        await Person.create(personData);
      }
      setShowForm(false);
      setEditingPerson(null);
      loadPeople();
    } catch (error) {
      console.error("Error saving person:", error);
    }
  };

  const handleEdit = (person) => {
    setEditingPerson(person);
    setShowForm(true);
  };

  const handleDelete = async (personId) => {
    if (confirm("Are you absolutely sure you want to delete this person? This action cannot be undone and will permanently remove all associated family links.")) {
      try {
        await Person.delete(personId);
        loadPeople();
      } catch (error) {
        console.error("Error deleting person:", error);
      }
    }
  };

  const filteredPeople = people.filter(person =>
    `${person.first_name} ${person.last_name || ''}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.maiden_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.birth_date?.includes(searchTerm)
  );

  // --- Stats Card Data (Unchanged, included for completeness) ---
  const statCards = [
    {
      title: 'Total Members',
      value: people.length,
      icon: <Users className="w-7 h-7" style={{ color: 'var(--heritage-forest)' }} />,
      bg: 'rgba(230, 247, 233, 0.8)',
      borderColor: 'var(--heritage-forest)',
      gradient: 'linear-gradient(135deg, #e6f7e9 0%, #d8eadc 100%)'
    },
    {
      title: 'Living Individuals',
      value: people.filter(p => !p.death_date).length,
      icon: <span className="text-xl font-bold" style={{ color: 'var(--heritage-gold)' }}>🌱</span>,
      bg: 'rgba(255, 248, 225, 0.8)',
      borderColor: 'var(--heritage-gold)',
      gradient: 'linear-gradient(135deg, #fff8e1 0%, #f7e6c9 100%)'
    },
    {
      title: 'Estimated Generations',
      value: Math.max(1, Math.ceil(people.length / 4)),
      icon: <span className="text-xl font-bold" style={{ color: 'var(--heritage-sage)' }}>🔗</span>,
      bg: 'rgba(233, 241, 247, 0.8)',
      borderColor: 'var(--heritage-sage)',
      gradient: 'linear-gradient(135deg, #e9f1f7 0%, #d9e5ec 100%)'
    }
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, damping: 10, duration: 0.5 } }
  };

  return (
    <div
      className="min-h-screen relative p-4"
      style={{
        background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)',
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239C92AC' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='M0 0h3v3H0V0zm3 3h3v3H3V3z'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)`,
        backgroundSize: '6px 6px'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100 relative z-10">
        
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10 pb-6 border-b"
          style={{ borderColor: 'rgba(var(--heritage-sage-rgb), 0.2)' }}
        >
          <div>
            <h1 className="text-5xl font-extrabold tracking-tight flex items-center" style={{ color: 'var(--heritage-forest)' }}>
              Family Legacy Hub <span className="ml-4 text-4xl transform rotate-12 origin-bottom">📜</span>
            </h1>
            <p className="opacity-75 mt-2 text-lg" style={{ color: 'var(--heritage-charcoal)' }}>
              A meticulously crafted panel for managing your ancestral records.
            </p>
          </div>
          <Button
            onClick={() => { setShowForm(true); setEditingPerson(null); }}
            className="shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] h-12 px-8 text-lg font-bold rounded-full"
            style={{ backgroundColor: 'var(--heritage-forest)', color: 'white', letterSpacing: '0.05em' }}
          >
            <Plus className="w-6 h-6 mr-2" />
            Add New Member
          </Button>
        </motion.div>

        {/* Stats Cards (Visual only, no logic change) */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {statCards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card
                className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl overflow-hidden relative border-l-8"
                style={{
                  borderColor: card.borderColor,
                  background: card.gradient,
                  filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.08))'
                }}
              >
                <CardContent className="p-7 flex items-center justify-between">
                  <div>
                    <p
                      className="text-md font-semibold opacity-70 mb-1 tracking-wide"
                      style={{ color: 'var(--heritage-charcoal)' }}
                    >
                      {card.title}
                    </p>
                    <p
                      className="text-4xl font-extrabold"
                      style={{ color: 'var(--heritage-forest)' }}
                    >
                      {card.value}
                    </p>
                  </div>
                  <AnimatedStatIcon {...card} />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Form Section (Unchanged) */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="mb-12 rounded-2xl overflow-hidden shadow-3xl border border-gold-200"
              style={{
                borderColor: 'rgba(212,175,55,0.4)',
                background: 'linear-gradient(160deg, #ffffff 0%, #fefcf5 100%)',
                filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.1))'
              }}
            >
              <PersonForm
                person={editingPerson}
                allPeople={people}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setEditingPerson(null);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search Bar (Unchanged) */}
        <Card className="shadow-xl mb-12 rounded-2xl border" style={{ borderColor: 'var(--heritage-sage)' }}>
          <CardContent className="p-5 md:p-6">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 opacity-60"
                style={{ color: 'var(--heritage-sage)' }} />
              <Input
                aria-label="Search family members by name or maiden name"
                placeholder="Uncover ancestors: Search by name, maiden name, or birth year..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-14 pr-6 text-lg h-14 rounded-xl transition-all duration-300 focus:ring-4 focus:ring-offset-2 focus:ring-offset-white"
                style={{
                  borderColor: 'var(--heritage-sage)',
                  outline: 'none',
                  boxShadow: 'none',
                  '--tw-ring-color': 'rgba(var(--heritage-gold-rgb), 0.5)'
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* People Grid / Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-80 rounded-2xl p-8 border border-dashed"
               style={{ borderColor: 'rgba(var(--heritage-sage-rgb), 0.5)', backgroundColor: 'rgba(255,255,255,0.7)' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 rounded-full border-4 border-t-transparent mx-auto mb-6"
              style={{ borderTopColor: 'var(--heritage-gold)', borderColor: 'rgba(var(--heritage-sage-rgb), 0.5)' }}
            />
            <p className="text-xl font-semibold mb-2" style={{ color: 'var(--heritage-forest)' }}>
              Forging connections...
            </p>
            <p className="text-md opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
              Unearthing your family's rich tapestry.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPeople.map((person, index) => (
                <motion.div
                  key={person._id}
                  layout
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.4, delay: index * 0.03, ease: "easeOut" }}
                  
                  // *** NEXT-LEVEL CARD STYLING & INTERACTIVITY ***
                  className="relative group cursor-pointer" 
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2), 0 0 10px var(--heritage-gold)', // Floating gold shadow
                    zIndex: 10 
                  }}
                  style={{
                    borderRadius: '16px',
                    border: '1px solid rgba(212,175,55,0.3)', // Subtle gold border
                    transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)' // Default shadow
                  }}
                >
                  <PersonCard person={person} onClick={() => handleEdit(person)} size="default" />
                  
                  {/* Admin Actions (Integrated and animated) */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    // `whileHover` on the parent container controls the visibility
                    animate={{ opacity: 0, y: -10 }} 
                    variants={{
                        hover: { opacity: 1, y: 0, transition: { duration: 0.2, staggerChildren: 0.05 } }
                    }}
                    whileHover="hover" // This links to the parent's whileHover trigger
                    className="absolute top-4 right-4 flex gap-3 z-20" // Increased z-index
                  >
                    <motion.div variants={{ hover: { scale: 1, x: 0 }, initial: { scale: 0.8, x: 10 } }}>
                      <Button
                        size="icon"
                        onClick={(e) => { e.stopPropagation(); handleEdit(person); }}
                        className="w-10 h-10 bg-white shadow-lg hover:bg-blue-50 transition-all text-blue-700 border border-blue-200 rounded-full"
                        title="Edit Family Member"
                      >
                        <Edit className="w-5 h-5" />
                      </Button>
                    </motion.div>
                    <motion.div variants={{ hover: { scale: 1, x: 0 }, initial: { scale: 0.8, x: 10 } }}>
                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={(e) => { e.stopPropagation(); handleDelete(person._id); }}
                        className="w-10 h-10 shadow-lg bg-red-600 hover:bg-red-700 transition-all text-white border border-red-200 rounded-full"
                        title="Delete Family Member"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Empty State / No Results (Unchanged) */}
        {filteredPeople.length === 0 && !loading && (
          <div className="text-center py-20 rounded-2xl border border-dashed"
               style={{ borderColor: 'rgba(var(--heritage-sage-rgb), 0.5)', backgroundColor: 'rgba(255,255,255,0.5)' }}>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.2 }}
            >
              <BookText className="w-20 h-20 mx-auto mb-6 opacity-40" style={{ color: 'var(--heritage-sage)' }} />
            </motion.div>
            <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--heritage-forest)' }}>
              {searchTerm ? 'No echoes from the past found...' : 'The Scroll Awaits Your First Entry'}
            </h3>
            <p className="opacity-70 max-w-lg mx-auto mb-8 text-lg" style={{ color: 'var(--heritage-charcoal)' }}>
              {searchTerm 
                ? 'Your quest for this specific ancestor yields no results. Perhaps refine your search, or ensure their legacy has been recorded.' 
                : 'Your family tree is a blank canvas! Begin by adding the foundational member to start charting your heritage.'}
            </p>
            {!searchTerm && (
              <Button 
                onClick={() => setShowForm(true)} 
                className="mt-6 shadow-xl h-12 px-7 text-lg font-bold rounded-full transition-all duration-300 hover:scale-[1.05] active:scale-95"
                style={{ backgroundColor: 'var(--heritage-gold)', color: 'white' }}
              >
                <Plus className="w-5 h-5 mr-2" />
                Inscribe First Ancestor
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}