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
  const [siblings, setSiblings] = useState([]); // <-- Added siblings state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const personId = urlParams.get('id');

  if (personId) {
    // reset old state to avoid showing stale spouse/parents
    setPerson(null);
    setSpouse(null);
    setFather(null);
    setMother(null);
    setChildren([]);
    setSiblings([]);
    setLoading(true);

    loadPersonDetails(personId);
  }
}, [window.location.search]); // triggers every time URL query string changes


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
  // ---- Spouse ----
if (
  currentPerson.spouse_id &&
  currentPerson.spouse_id !== currentPerson._id
) {
  const s = allPeople.find(p => p._id === currentPerson.spouse_id);

  if (s && s._id !== currentPerson._id) setSpouse(s);
}

// ---- Parents ----
const f = allPeople.find(p => p._id === currentPerson.father_id);
const m = allPeople.find(p => p._id === currentPerson.mother_id);

if (f && f._id !== currentPerson._id) setFather(f);
if (m && m._id !== currentPerson._id) setMother(m);

// ---- Children ----
const personChildren = allPeople.filter(p =>
  p._id !== currentPerson._id && // child cannot be self
  (p.father_id === currentPerson._id || p.mother_id === currentPerson._id)
);
setChildren(personChildren);

// ---- Siblings ----
const personSiblings = allPeople.filter(p =>
  p._id !== currentPerson._id &&
  p._id !== currentPerson.father_id && 
  p._id !== currentPerson.mother_id &&
  currentPerson.father_id &&
  currentPerson.mother_id &&
  p.father_id === currentPerson.father_id &&
  p.mother_id === currentPerson.mother_id
);
setSiblings(personSiblings);


      // Alternative: To find half-siblings (share either father or mother), use:
      /*
      const personSiblings = allPeople.filter(p =>
        p._id !== personId &&
        (p.father_id === currentPerson.father_id || p.mother_id === currentPerson.mother_id)
      );
      */
      //

      setSiblings(personSiblings);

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
      className="min-h-screen animate-fadeIn" 
      style={{ background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)' }}
    >
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(createPageUrl("FamilyTree"))}
            className="rounded-full shadow-md hover:shadow-xl hover:-translate-y-1 transition transform duration-300"
          >
            <ArrowLeft className="w-5 h-5 text-heritage-forest" />
          </Button>
          <div>
            <h1 
              className="text-3xl md:text-4xl font-extrabold animate-fadeInUp" 
              style={{ color: 'var(--heritage-forest)' }}
            >
              {person.first_name} {person.last_name}
            </h1>
            <p className="opacity-70 text-sm md:text-base" style={{ color: 'var(--heritage-charcoal)' }}>
              Family Member Details
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 overflow-hidden rounded-xl border border-yellow-100/20 bg-gradient-to-br from-white to-[#f9f6ef]">
              <CardContent className="p-0">
                {/* Profile Image */}
                <div className="h-64 relative overflow-hidden rounded-t-xl bg-gradient-to-br from-gray-100 to-gray-200 group">
                  {person.profile_image ? (
                    <img 
                      src={person.profile_image} 
                      alt={`${person.first_name} ${person.last_name}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-16 h-16 text-heritage-sage" />
                    </div>
                  )}

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    {person.death_date ? (
                      <Badge className="bg-gradient-to-r from-gray-300 to-gray-400 text-heritage-charcoal shadow-md">
                        {format(new Date(person.birth_date), "yyyy")} - {format(new Date(person.death_date), "yyyy")}
                      </Badge>
                    ) : (
                      <Badge
                        className="shadow-md animate-pulse"
                        style={{ backgroundColor: 'var(--heritage-gold)', color: 'var(--heritage-forest)'}}> Living </Badge>
                    )}
                  </div>
                </div>

                {/* Basic Info */}
                <div className="p-6 space-y-3">
                  <h2 className="text-2xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                    {person.first_name} {person.last_name}
                  </h2>
                  {person.maiden_name && (
                    <p className="text-sm opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                      née {person.maiden_name}
                    </p>
                  )}
                  {person.bio && (
                    <p className="text-sm leading-relaxed opacity-80" style={{ color: 'var(--heritage-charcoal)' }}>
                      {person.bio}
                    </p>
                  )}

                  {/* Quick Facts */}
                  <div className="space-y-2">
                    {person.birth_date && (
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="w-4 h-4 text-heritage-sage" />
                        <span>
                          Born {format(new Date(person.birth_date), "MMM d, yyyy")}
                          {getAge() && ` (Age ${getAge()})`}
                        </span>
                      </div>
                    )}
                    {person.birth_place && (
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-4 h-4 text-heritage-sage" />
                        <span>{person.birth_place}</span>
                      </div>
                    )}
                    {person.occupation && (
                      <div className="flex items-center gap-3 text-sm">
                        <Briefcase className="w-4 h-4 text-heritage-sage" />
                        <span>{person.occupation}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Family Connections */}
            <Card className="shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300">
              <CardHeader>
                <CardTitle className="text-heritage-forest">Family Connections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {spouse && (
                  <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
                    <Heart className="w-4 h-4 text-heritage-gold" />
                    <span className="font-medium">Spouse:</span>
                    <Button variant="link" className="p-0 h-auto" onClick={() => navigate(createPageUrl(`PersonDetails?id=${spouse._id}`))}>
                      {spouse.first_name} {spouse.last_name}
                    </Button>
                  </div>
                )}
                {(father || mother) && (
                  <div className="space-y-2">
                    <span className="font-medium text-sm">Parents:</span>
                    {father && (
                      <div className="ml-4 flex items-center gap-2 hover:scale-105 transition-transform duration-300">
                        <Button variant="link" className="p-0 h-auto text-sm" onClick={() => navigate(createPageUrl(`PersonDetails?id=${father._id}`))}>
                          {father.first_name} {father.last_name} (Father)
                        </Button>
                      </div>
                    )}
                    {mother && (
                      <div className="ml-4 flex items-center gap-2 hover:scale-105 transition-transform duration-300">
                        <Button variant="link" className="p-0 h-auto text-sm" onClick={() => navigate(createPageUrl(`PersonDetails?id=${mother._id}`))}>
                          {mother.first_name} {mother.last_name} (Mother)
                        </Button>
                      </div>
                    )}
                  </div>
                )}
                {siblings.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-medium text-sm">Siblings:</span>
                    {siblings.map(sib => (
                      <div key={sib._id} className="ml-4 hover:scale-105 transition-transform duration-300">
                        <Button
                          variant="link"
                          className="p-0 h-auto text-sm"
                          onClick={() => navigate(createPageUrl(`PersonDetails?id=${sib._id}`))}
                        >
                          {sib.first_name} {sib.last_name}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                {children.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-medium text-sm">Children:</span>
                    {children.map(child => (
                      <div key={child._id} className="ml-4 hover:scale-105 transition-transform duration-300">
                        <Button variant="link" className="p-0 h-auto text-sm" onClick={() => navigate(createPageUrl(`PersonDetails?id=${child._id}`))}>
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
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="lifestory" className="w-full">
              <TabsList className="grid w-full grid-cols-2 rounded-xl border border-yellow-200 bg-white shadow-md">
                <TabsTrigger value="lifestory" className="hover:bg-heritage-gold hover:text-heritage-forest transition-colors duration-300">Life Story</TabsTrigger>
                <TabsTrigger value="details" className="hover:bg-heritage-gold hover:text-heritage-forest transition-colors duration-300">Basic Details</TabsTrigger>
              </TabsList>
              
              <TabsContent value="lifestory" className="mt-6">
                <Card className="shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300">
                  <CardHeader>
                    <CardTitle className="text-heritage-forest">Life Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PersonTimeline events={person.life_events || []} />
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="details" className="mt-6">
                <Card className="shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300">
                  <CardHeader>
                    <CardTitle className="text-heritage-forest">Contact & Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      {person.phone && (
                        <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
                          <Phone className="w-5 h-5 text-heritage-sage" />
                          <div>
                            <p className="text-sm font-medium">Phone</p>
                            <p className="text-sm opacity-70">{person.phone}</p>
                          </div>
                        </div>
                      )}
                      {person.email && (
                        <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
                          <Mail className="w-5 h-5 text-heritage-sage" />
                          <div>
                            <p className="text-sm font-medium">Email</p>
                            <p className="text-sm opacity-70">{person.email}</p>
                          </div>
                        </div>
                      )}
                      {person.address && (
                        <div className="flex items-start gap-3 md:col-span-2 hover:scale-105 transition-transform duration-300">
                          <Home className="w-5 h-5 text-heritage-sage mt-0.5" />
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
