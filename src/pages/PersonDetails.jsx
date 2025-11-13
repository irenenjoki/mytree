import React, { useState, useEffect } from "react";
import { Person } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, User, Calendar, MapPin, Briefcase, Phone, Mail, Home, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import PersonTimeline from "../components/person/PersonTimeline";

export default function PersonDetails() {
  const navigate = useNavigate();
  const [person, setPerson] = useState(null);
  const [spouse, setSpouse] = useState(null);
  const [father, setFather] = useState(null);
  const [mother, setMother] = useState(null);
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const personId = urlParams.get('id');
    
    if (personId) {
      loadPersonDetails(personId);
    }
  }, []);

  const loadPersonDetails = async (personId) => {
    try {
      const allPeople = await Person.list();
      const currentPerson = allPeople.find(p => p._id === personId);
      
      if (!currentPerson) {
        navigate(createPageUrl("FamilyTree"));
        return;
      }

      setPerson(currentPerson);

      // Load related people
      if (currentPerson.spouse_id) {
        setSpouse(allPeople.find(p => p._id === currentPerson.spouse_id));
      }
      if (currentPerson.father_id) {
        setFather(allPeople.find(p => p._id === currentPerson.father_id));
      }
      if (currentPerson.mother_id) {
        setMother(allPeople.find(p => p._id === currentPerson.mother_id));
      }

      // Find children
      const personChildren = allPeople.filter(p => 
        p.father_id === personId || p.mother_id === personId
      );
      setChildren(personChildren);

    } catch (error) {
      console.error("Error loading person details:", error);
    }
    setLoading(false);
  };

  const getAge = () => {
    if (!person?.birth_date) return null;
    const birthDate = new Date(person.birth_date);
    const endDate = person.death_date ? new Date(person.death_date) : new Date();
    return Math.floor((endDate - birthDate) / (365.25 * 24 * 60 * 60 * 1000));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div 
            className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
            style={{ borderColor: 'var(--heritage-forest)' }}
          />
          <p>Loading person details...</p>
        </div>
      </div>
    );
  }

  if (!person) {
    return <div>Person not found</div>;
  }

  return (
    <div 
      className="min-h-screen"
      style={{ background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)' }}
    >
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(createPageUrl("FamilyTree"))}
            className="rounded-full shadow-md"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
              {person.first_name} {person.last_name}
            </h1>
            <p className="opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
              Family Member Details
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg overflow-hidden">
              <CardContent className="p-0">
                {/* Profile Image */}
                <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                  {person.profile_image ? (
                    <img 
                      src={person.profile_image} 
                      alt={`${person.first_name} ${person.last_name}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-16 h-16" style={{ color: 'var(--heritage-sage)' }} />
                    </div>
                  )}
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    {person.death_date ? (
                      <Badge variant="secondary">
                        {format(new Date(person.birth_date), "yyyy")} - {format(new Date(person.death_date), "yyyy")}
                      </Badge>
                    ) : (
                      <Badge style={{ backgroundColor: 'var(--heritage-gold)', color: 'var(--heritage-forest)' }}>
                        Living
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Basic Info */}
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--heritage-forest)' }}>
                    {person.first_name} {person.last_name}
                  </h2>
                  {person.maiden_name && (
                    <p className="text-sm mb-4 opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                      née {person.maiden_name}
                    </p>
                  )}
                  
                  {person.bio && (
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--heritage-charcoal)' }}>
                      {person.bio}
                    </p>
                  )}

                  {/* Quick Facts */}
                  <div className="space-y-3">
                    {person.birth_date && (
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="w-4 h-4" style={{ color: 'var(--heritage-sage)' }} />
                        <span>
                          Born {format(new Date(person.birth_date), "MMM d, yyyy")}
                          {getAge() && ` (Age ${getAge()})`}
                        </span>
                      </div>
                    )}
                    
                    {person.birth_place && (
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-4 h-4" style={{ color: 'var(--heritage-sage)' }} />
                        <span>{person.birth_place}</span>
                      </div>
                    )}
                    
                    {person.occupation && (
                      <div className="flex items-center gap-3 text-sm">
                        <Briefcase className="w-4 h-4" style={{ color: 'var(--heritage-sage)' }} />
                        <span>{person.occupation}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Family Connections */}
            <Card className="shadow-lg mt-6">
              <CardHeader>
                <CardTitle style={{ color: 'var(--heritage-forest)' }}>Family Connections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {spouse && (
                  <div className="flex items-center gap-3">
                    <Heart className="w-4 h-4" style={{ color: 'var(--heritage-gold)' }} />
                    <span className="font-medium">Spouse:</span>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto"
                      onClick={() => navigate(createPageUrl(`PersonDetails?id=${spouse._id}`))}
                    >
                      {spouse.first_name} {spouse.last_name}
                    </Button>
                  </div>
                )}
                
                {(father || mother) && (
                  <div className="space-y-2">
                    <span className="font-medium text-sm">Parents:</span>
                    {father && (
                      <div className="ml-4 flex items-center gap-2">
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-sm"
                          onClick={() => navigate(createPageUrl(`PersonDetails?id=${father._id}`))}
                        >
                          {father.first_name} {father.last_name} (Father)
                        </Button>
                      </div>
                    )}
                    {mother && (
                      <div className="ml-4 flex items-center gap-2">
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-sm"
                          onClick={() => navigate(createPageUrl(`PersonDetails?id=${mother._id}`))}
                        >
                          {mother.first_name} {mother.last_name} (Mother)
                        </Button>
                      </div>
                    )}
                  </div>
                )}
                
                {children.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-medium text-sm">Children:</span>
                    {children.map(child => (
                      <div key={child._id} className="ml-4">
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-sm"
                          onClick={() => navigate(createPageUrl(`PersonDetails?id=${child._id}`))}
                        >
                          {child.first_name} {child.last_name}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="lifestory" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="lifestory">Life Story</TabsTrigger>
                <TabsTrigger value="details">Basic Details</TabsTrigger>
              </TabsList>
              
              <TabsContent value="lifestory" className="mt-6">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle style={{ color: 'var(--heritage-forest)' }}>Life Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PersonTimeline events={person.life_events || []} />
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="details" className="mt-6">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle style={{ color: 'var(--heritage-forest)' }}>Contact & Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      {person.phone && (
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5" style={{ color: 'var(--heritage-sage)' }} />
                          <div>
                            <p className="text-sm font-medium">Phone</p>
                            <p className="text-sm opacity-70">{person.phone}</p>
                          </div>
                        </div>
                      )}
                      
                      {person.email && (
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5" style={{ color: 'var(--heritage-sage)' }} />
                          <div>
                            <p className="text-sm font-medium">Email</p>
                            <p className="text-sm opacity-70">{person.email}</p>
                          </div>
                        </div>
                      )}
                      
                      {person.address && (
                        <div className="flex items-start gap-3 md:col-span-2">
                          <Home className="w-5 h-5 mt-0.5" style={{ color: 'var(--heritage-sage)' }} />
                          <div>
                            <p className="text-sm font-medium">Address</p>
                            <p className="text-sm opacity-70">{person.address}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}