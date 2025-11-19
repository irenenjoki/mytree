import React, { useState, useEffect } from "react";
import { Person } from "@/api/entities";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Users, Calendar, MapPin, Heart, User, Group, UserRoundCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function Members() {
  const navigate = useNavigate();
  const [people, setPeople] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPeople();
  }, []);

  const loadPeople = async () => {
    try {
      const allPeople = await Person.list("-created_date");
      setPeople(allPeople);
    } catch (error) {
      console.error("Error loading people:", error);
    }
    setLoading(false);
  };

  const filteredPeople = people.filter(person => 
    `${person.first_name} ${person.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.maiden_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.birth_place?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.occupation?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePersonClick = (person) => {
    navigate(createPageUrl(`PersonDetails?id=${person._id}`));
  };

  const getAge = (person) => {
    if (!person.birth_date) return null;
    const birthDate = new Date(person.birth_date);
    const endDate = person.death_date ? new Date(person.death_date) : new Date();
    return Math.floor((endDate - birthDate) / (365.25 * 24 * 60 * 60 * 1000));
  };

  return (
    <div 
      className="min-h-screen"
      style={{ background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)' }}
    >
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--heritage-forest)' }}>
            Family Members
          </h1>
          <p className="text-lg opacity-80" style={{ color: 'var(--heritage-charcoal)' }}>
            Browse and explore all family members in our heritage tree
          </p>
        </div>

        {/* Search */}
        <Card className="shadow-md mb-8 ">
          <CardContent className="p-6 ">
            <div className="relative max-w-md mx-auto 'var(--heritage-gold)'">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" 
                     style={{ color: 'var(--heritage-sage)' }} />
              <Input
                placeholder="Search by name, place, or occupation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                style={{
          borderColor: 'var(--heritage-gold)',        // <-- GOLD BORDER
          color: 'var(--heritage-gold)' 
        }}
              />
              
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-sm">
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 mx-auto mb-2" style={{ color: 'var(--heritage-sage)' }} />
              <p className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                {people.length}
              </p>
              <p className="text-sm opacity-70">Total Members</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-sm">
            <CardContent className="p-4 text-center">
              <div 
                className="w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--heritage-gold)' }}
              >
                <span className="text-xs font-bold" style={{ color: 'var(--heritage-forest)' }}>L</span>
              </div>
              <p className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                {people.filter(p => !p.death_date).length}
              </p>
              <p className="text-sm opacity-70">Living</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4 text-center">
              <Heart className="w-8 h-8 mx-auto mb-2" style={{ color: 'var(--heritage-burgandy)' }} />
              <p className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                {people.filter(p => p.spouse_id).length}
              </p>
              <p className="text-sm opacity-70">Married</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4 text-center">
              <UserRoundCheck className="w-8 h-8 mx-auto mb-2" style={{ color: 'var(--heritage-sage)' }} />
              <p className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                {searchTerm ? filteredPeople.length : people.length}
              </p>
              <p className="text-sm opacity-70">{searchTerm ? 'Found' : 'Total'}</p>
            </CardContent>
          </Card>
        </div>

        {/* Members List */}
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPeople.map((person, index) => (
              <motion.div
                key={person._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card 
                  className="shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  onClick={() => handlePersonClick(person)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Profile Image */}
                      <div className="w-16 h-16 rounded-full overflow-hidden shadow-sm border-2 flex-shrink-0"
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
                            style={{ backgroundColor: 'var(--heritage-forest)' }}
                          >
                            <User className="w-8 h-8 text-white" />
                          </div>
                        )}
                      </div>

                      {/* Person Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg group-hover:text-current transition-colors"
                            style={{ color: 'var(--heritage-forest)' }}>
                          {person.first_name} {person.last_name}
                        </h3>
                        
                        {person.maiden_name && (
                          <p className="text-sm opacity-70 mb-2">
                            née {person.maiden_name}
                          </p>
                        )}

                        <div className="space-y-1">
                          {person.birth_date && (
                            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--heritage-sage)' }}>
                              <Calendar className="w-4 h-4" />
                              <span>
                                {format(new Date(person.birth_date), "MMM d, yyyy")}
                                {getAge(person) && ` (${getAge(person)}y)`}
                              </span>
                            </div>
                          )}

                          {person.birth_place && (
                            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--heritage-sage)' }}>
                              <MapPin className="w-4 h-4" />
                              <span className="truncate">{person.birth_place}</span>
                            </div>
                          )}

                          {person.occupation && (
                            <div className="text-sm" style={{ color: 'var(--heritage-charcoal)' }}>
                              <span className="font-medium">{person.occupation}</span>
                            </div>
                          )}
                        </div>

                        {/* Status Badges */}
                        <div className="flex gap-2 mt-3">
                          {person.death_date ? (
                            <Badge variant="outline" className="text-xs">
                              {format(new Date(person.birth_date), "yyyy")} - {format(new Date(person.death_date), "yyyy")}
                            </Badge>
                          ) : (
                            <Badge 
                              className="text-xs"
                              style={{ backgroundColor: 'var(--heritage-gold)', color: 'var(--heritage-forest)' }}
                            >
                              Living
                            </Badge>
                          )}
                          
                          {person.spouse_id && (
                            <Badge variant="outline" className="text-xs">
                              <Heart className="w-3 h-3 mr-1" />
                              Married
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {filteredPeople.length === 0 && !loading && (
          <div className="text-center py-16">
            <Search className="w-16 h-16 mx-auto mb-4 opacity-30" style={{ color: 'var(--heritage-sage)' }} />
            <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--heritage-forest)' }}>
              {searchTerm ? 'No matching family members found' : 'No family members yet'}
            </h3>
            <p className="opacity-70 mb-6" style={{ color: 'var(--heritage-charcoal)' }}>
              {searchTerm ? 'Try adjusting your search terms to find family members.' : 'Start building your family tree by adding family members through the admin panel.'}
            </p>
            {!searchTerm && (
              <Button 
                onClick={() => navigate(createPageUrl("AdminPanel"))}
                style={{ backgroundColor: 'var(--heritage-forest)' }}
              >
                Go to Admin Panel
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}