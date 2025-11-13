import React, { useState, useEffect } from "react";
import { Person } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search, Users, Edit, Trash2 } from "lucide-react";
import PersonForm from "../components/admin/PersonForm";
import PersonCard from "../components/tree/PersonCard";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminPanel() {
  const [people, setPeople] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingPerson, setEditingPerson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPeople();
  }, []);

  const loadPeople = async () => {
    try {
      setLoading(true);
      const allPeople = await Person.list("-created_date");
      setPeople(allPeople);
    } catch (error) {
      console.error("Error loading people:", error);
    }
    finally {
      setLoading(false);
    }
    
  };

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
    if (confirm("Are you sure you want to delete this person? This action cannot be undone.")) {
      try {
        await Person.delete(personId);
        loadPeople();
      } catch (error) {
        console.error("Error deleting person:", error);
      }
    }
  };


  console.log(" ===== people====",people)

  const filteredPeople = people.filter(person => 
    `${person.first_name} ${person.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.maiden_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div 
      className="min-h-screen"
      style={{ background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)' }}
    >
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
              Family Administration
            </h1>
            <p className="opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
              Manage family members and their relationships
            </p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="shadow-lg"
            style={{ backgroundColor: 'var(--heritage-forest)', color: 'white' }}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Family Member
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                    Total Members
                  </p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                    {people.length}
                  </p>
                </div>
                <Users className="w-8 h-8" style={{ color: 'var(--heritage-sage)' }} />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                    Living Members
                  </p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                    {people.filter(p => !p.death_date).length}
                  </p>
                </div>
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--heritage-gold)' }}
                >
                  <span className="text-xs font-bold" style={{ color: 'var(--heritage-forest)' }}>
                    L
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                    Generations
                  </p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                    {/* Calculate based on family depth */}
                    {Math.max(1, Math.ceil(people.length / 3))}
                  </p>
                </div>
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--heritage-sage)' }}
                >
                  <span className="text-xs font-bold text-white">G</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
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

        {/* Search */}
        <Card className="shadow-md mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" 
                     style={{ color: 'var(--heritage-sage)' }} />
              <Input
                placeholder="Search family members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* People Grid */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div 
                className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
                style={{ borderColor: 'var(--heritage-forest)' }}
              />
              <p>Loading family members...</p>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredPeople.map((person, index) => (
                <motion.div
                  key={person._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="relative group"
                >
                  <PersonCard person={person} onClick={() => {}} size="default" />
                  
                  {/* Admin Actions */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-1">
                    <Button
                      size="icon"
                      variant="secondary"
                      onClick={() => handleEdit(person)}
                      className="w-8 h-8 bg-white shadow-md"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => handleDelete(person._id)}
                      className="w-8 h-8 shadow-md"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {filteredPeople.length === 0 && !loading && (
          <div className="text-center py-16">
            <Users className="w-16 h-16 mx-auto mb-4 opacity-30" style={{ color: 'var(--heritage-sage)' }} />
            <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--heritage-forest)' }}>
              {searchTerm ? 'No matching family members' : 'No family members yet'}
            </h3>
            <p className="opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
              {searchTerm ? 'Try adjusting your search terms' : 'Start building your family tree by adding the first family member.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}