import React, { useState, useEffect } from "react";
import { Person } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  ArrowLeft, User, Calendar, MapPin, Briefcase, Phone, Mail, Home, Heart,
  Lock, Users, Mail as MailIcon, EyeOff, Archive, RefreshCw, HeartOff
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import PersonTimeline from "../components/person/PersonTimeline";

export default function PersonDetails() {
  const navigate = useNavigate();
  const [person, setPerson] = useState(null);
  const [spouse, setSpouse] = useState(null);
  const [exSpouse, setExSpouse] = useState(null); // Explicitly track divorced connection
  const [father, setFather] = useState(null);
  const [mother, setMother] = useState(null);
  const [children, setChildren] = useState([]);
  const [siblings, setSiblings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Feature states
  const [relationshipFilter, setRelationshipFilter] = useState("all");
  const [inviteEmail, setInviteEmail] = useState("");
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const personId = urlParams.get('id');

    if (personId) {
      setPerson(null);
      setSpouse(null);
      setExSpouse(null);
      setFather(null);
      setMother(null);
      setChildren([]);
      setSiblings([]);
      setLoading(true);
      loadPersonDetails(personId);
    }
  }, [window.location.search]);

  const loadPersonDetails = async (personId) => {
    try {
      const allPeople = await Person.list();
      const currentPerson = allPeople.find(p => p._id === personId);
      
      if (!currentPerson) {
        navigate(createPageUrl("FamilyTree"));
        return;
      }

      setPerson(currentPerson);

      // --- Spouse & Ex-Spouse Logic ---
      let foundSpouse = null;
      let foundExSpouse = null;

      // Check legacy field first
      if (currentPerson.spouse_id) {
        foundSpouse = allPeople.find(p => p._id === currentPerson.spouse_id);
      } else {
        // Find active spouse/partner
        const spouseRel = currentPerson.relationships?.find(r => 
          ["spouse", "partner"].includes(r.type)
        );
        // Find divorced/ex-spouse
        const exSpouseRel = currentPerson.relationships?.find(r => 
          ["ex_spouse", "divorced"].includes(r.type)
        );

        if (spouseRel) {
          foundSpouse = allPeople.find(p => p._id === spouseRel.person_id);
        }
        if (exSpouseRel) {
          foundExSpouse = allPeople.find(p => p._id === exSpouseRel.person_id);
        }
      }
      
      if (foundSpouse) setSpouse(foundSpouse);
      if (foundExSpouse) setExSpouse(foundExSpouse);

      // Parents
      const f = allPeople.find(p => p._id === currentPerson.father_id) ||
                allPeople.find(p => 
                  currentPerson.relationships?.some(r => r.type.includes("father") && r.person_id === p._id)
                );
      const m = allPeople.find(p => p._id === currentPerson.mother_id) ||
                allPeople.find(p => 
                  currentPerson.relationships?.some(r => r.type.includes("mother") && r.person_id === p._id)
                );
      if (f) setFather(f);
      if (m) setMother(m);

      // Children
      const personChildren = allPeople.filter(p =>
        p._id !== currentPerson._id &&
        (p.father_id === currentPerson._id || p.mother_id === currentPerson._id ||
         p.relationships?.some(r => 
           (r.type.includes("father") || r.type.includes("mother")) && r.person_id === currentPerson._id
         ))
      );
      setChildren(personChildren);

      // Siblings
      const personSiblings = allPeople.filter(p =>
        p._id !== currentPerson._id &&
        ((currentPerson.father_id && p.father_id === currentPerson.father_id) ||
         (currentPerson.mother_id && p.mother_id === currentPerson.mother_id))
      );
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

  const getFilteredConnections = () => {
    switch (relationshipFilter) {
      case "parents": return { father, mother };
      case "siblings": return { siblings };
      case "children": return { children };
      case "spouse": return { spouse, exSpouse };
      case "living": return {
        father: father && !father.death_date ? father : null,
        mother: mother && !mother.death_date ? mother : null,
        siblings: siblings.filter(s => !s.death_date),
        children: children.filter(c => !c.death_date),
        spouse: spouse && !spouse.death_date ? spouse : null,
        exSpouse: exSpouse && !exSpouse.death_date ? exSpouse : null
      };
      case "deceased": return {
        father: father && father.death_date ? father : null,
        mother: mother && mother.death_date ? mother : null,
        siblings: siblings.filter(s => s.death_date),
        children: children.filter(c => c.death_date),
        spouse: spouse && spouse.death_date ? spouse : null,
        exSpouse: exSpouse && exSpouse.death_date ? exSpouse : null
      };
      default: return { spouse, exSpouse, father, mother, siblings, children };
    }
  };

  const filtered = getFilteredConnections();

  const handleSendInvite = () => {
    if (!inviteEmail || !inviteEmail.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    alert(`Invite sent to ${inviteEmail}! (Demo — connect to your backend)`);
    setInviteEmail("");
    setIsInviteOpen(false);
  };

  const handleArchive = async () => {
    if (window.confirm(
      "Archive this profile?\n\n" +
      "This person will be hidden from the family tree and search results, " +
      "but all data will be preserved."
    )) {
      try {
        await Person.update(person._id, { is_archived: true });
        alert("Profile archived successfully.");
        loadPersonDetails(person._id);
      } catch (err) {
        console.error("Failed to archive:", err);
        alert("Failed to archive profile.");
      }
    }
  };

  const handleUnarchive = async () => {
    if (window.confirm("Restore this profile to the family tree?")) {
      try {
        await Person.update(person._id, { is_archived: false });
        alert("Profile restored successfully.");
        loadPersonDetails(person._id);
      } catch (err) {
        console.error("Failed to restore:", err);
        alert("Failed to restore profile.");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4" style={{ borderColor: 'var(--heritage-forest)' }} />
          <p>Loading person details...</p>
        </div>
      </div>
    );
  }

  if (!person) return <div className="text-center py-16">Person not found</div>;

  if (person.is_archived) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)' }}>
        <Card className="max-w-lg shadow-2xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl" style={{ color: 'var(--heritage-forest)' }}>
              <Archive className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              Profile Archived
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-lg">
              <strong>{person.first_name} {person.last_name}</strong> has been archived.
            </p>
            <p className="text-muted-foreground">
              This profile is currently hidden from the family tree but the data is preserved.
            </p>
            <div className="flex flex-col gap-3">
              <Button onClick={handleUnarchive} className="flex items-center justify-center gap-2" style={{ backgroundColor: 'var(--heritage-forest)' }}>
                <RefreshCw className="w-4 h-4" /> Restore Profile
              </Button>
              <Button onClick={() => navigate(createPageUrl("FamilyTree"))} variant="outline">
                Return to Family Tree
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #fefef9 0%, #f8f7f2 100%)' }}>
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(createPageUrl("FamilyTree"))}
              className="rounded-full shadow-md"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl md:text-4xl font-extrabold" style={{ color: 'var(--heritage-forest)' }}>
                  {person.first_name} {person.last_name}
                </h1>
                {person.is_private && (
                  <Badge variant="destructive" className="flex items-center gap-1 text-sm">
                    <Lock className="w-4 h-4" />
                    Private Profile
                  </Badge>
                )}
              </div>
              <p className="opacity-70 text-sm md:text-base mt-1">Family Member Details</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              variant="destructive"
              onClick={handleArchive}
              className="flex items-center gap-2"
            >
              <Archive className="w-4 h-4" />
              Archive Profile
            </Button>

            <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2" style={{ backgroundColor: 'var(--heritage-forest)' }}>
                  <Users className="w-4 h-4" />
                  Invite Family Member
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Invite to Collaborate</DialogTitle>
                  <DialogDescription>Send an invite to view and edit the family tree.</DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="family@example.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsInviteOpen(false)}>Cancel</Button>
                  <Button onClick={handleSendInvite} style={{ backgroundColor: 'var(--heritage-forest)' }}>
                    <MailIcon className="w-4 h-4 mr-2" /> Send Invite
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Privacy Banner */}
        {person.is_private && (
          <div className="max-w-5xl mx-auto mb-10 p-8 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl shadow-lg">
            <div className="flex items-center gap-4 text-amber-900">
              <Lock className="w-10 h-10 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold mb-2">This Profile is Private</h2>
                <p className="text-base leading-relaxed">
                  Only approved family collaborators can view full details. Sensitive information such as contact details, exact dates, and personal notes are hidden from public view.
                </p>
                <p className="text-sm mt-3 opacity-80">
                  The person's name and position in the family tree remain visible to maintain tree structure.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card & Family Connections */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-xl overflow-hidden rounded-2xl">
              <CardContent className="p-0">
                <div className="relative h-72 bg-gradient-to-br from-gray-100 to-gray-200">
                  {person.profile_image && !person.is_private ? (
                    <img
                      src={person.profile_image}
                      alt={`${person.first_name} ${person.last_name}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center">
                      {person.is_private ? (
                        <>
                          <EyeOff className="w-20 h-20 text-gray-400 mb-4" />
                          <p className="text-gray-500 text-lg">Photo Hidden</p>
                        </>
                      ) : (
                        <User className="w-20 h-20 text-gray-400" />
                      )}
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    {person.death_date ? (
                      <Badge className="bg-gray-700 text-white px-3 py-1">
                        {format(new Date(person.birth_date), "yyyy")} – {format(new Date(person.death_date), "yyyy")}
                      </Badge>
                    ) : (
                      <Badge style={{ backgroundColor: 'var(--heritage-gold)', color: 'var(--heritage-forest)' }} className="px-4 py-1">
                        Living
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <h2 className="text-3xl font-bold" style={{ color: 'var(--heritage-forest)' }}>
                    {person.first_name} {person.last_name}
                  </h2>
                  {person.maiden_name && (
                    <p className="text-lg opacity-70">née {person.maiden_name}</p>
                  )}
                  {person.bio && (
                    <p className="text-base leading-relaxed opacity-90 mt-4">{person.bio}</p>
                  )}

                  <div className="space-y-3 mt-6">
                    {person.birth_date && (
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-heritage-sage" />
                        <span>Born {format(new Date(person.birth_date), "MMMM d, yyyy")}</span>
                      </div>
                    )}
                    {person.birth_place && (
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-heritage-sage" />
                        <span>{person.birth_place}</span>
                      </div>
                    )}
                    {person.occupation && (
                      <div className="flex items-center gap-3">
                        <Briefcase className="w-5 h-5 text-heritage-sage" />
                        <span>{person.occupation}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle style={{ color: 'var(--heritage-forest)' }}>Family Connections</CardTitle>
                <Select value={relationshipFilter} onValueChange={setRelationshipFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="spouse">Spouse</SelectItem>
                    <SelectItem value="parents">Parents</SelectItem>
                    <SelectItem value="siblings">Siblings</SelectItem>
                    <SelectItem value="children">Children</SelectItem>
                    <SelectItem value="living">Living</SelectItem>
                    <SelectItem value="deceased">Deceased</SelectItem>
                  </SelectContent>
                </Select>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Active Spouse Display */}
                {filtered.spouse && (
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-rose-500" />
                    <Button variant="link" className="p-0 text-base font-medium" onClick={() => navigate(createPageUrl(`PersonDetails?id=${filtered.spouse._id}`))}>
                      {filtered.spouse.first_name} {filtered.spouse.last_name} (Spouse)
                    </Button>
                  </div>
                )}

                {/* Divorced Connection Display */}
                {filtered.exSpouse && (
                  <div className="flex items-center gap-3">
                    <HeartOff className="w-5 h-5 text-gray-400" />
                    <Button variant="link" className="p-0 text-base font-medium text-gray-500 italic" onClick={() => navigate(createPageUrl(`PersonDetails?id=${filtered.exSpouse._id}`))}>
                      {filtered.exSpouse.first_name} {filtered.exSpouse.last_name} (Divorced)
                    </Button>
                  </div>
                )}

                {(filtered.father || filtered.mother) && (
                  <div>
                    <p className="font-medium mb-2">Parents</p>
                    {filtered.father && (
                      <Button variant="link" className="block ml-4 text-left" onClick={() => navigate(createPageUrl(`PersonDetails?id=${filtered.father._id}`))}>
                        👨 {filtered.father.first_name} {filtered.father.last_name}
                      </Button>
                    )}
                    {filtered.mother && (
                      <Button variant="link" className="block ml-4 text-left" onClick={() => navigate(createPageUrl(`PersonDetails?id=${filtered.mother._id}`))}>
                        👩 {filtered.mother.first_name} {filtered.mother.last_name}
                      </Button>
                    )}
                  </div>
                )}

                {filtered.siblings?.length > 0 && (
                  <div>
                    <p className="font-medium mb-2">Siblings ({filtered.siblings.length})</p>
                    {filtered.siblings.map(sib => (
                      <Button key={sib._id} variant="link" className="block ml-4 text-left" onClick={() => navigate(createPageUrl(`PersonDetails?id=${sib._id}`))}>
                        {sib.gender === "male" ? "👨" : "👩"} {sib.first_name} {sib.last_name}
                      </Button>
                    ))}
                  </div>
                )}

                {filtered.children?.length > 0 && (
                  <div>
                    <p className="font-medium mb-2">Children ({filtered.children.length})</p>
                    {filtered.children.map(child => (
                      <Button key={child._id} variant="link" className="block ml-4 text-left" onClick={() => navigate(createPageUrl(`PersonDetails?id=${child._id}`))}>
                        {child.gender === "male" ? "👦" : "👧"} {child.first_name} {child.last_name}
                      </Button>
                    ))}
                  </div>
                )}

                {Object.values(filtered).every(v => !v || (Array.isArray(v) && v.length === 0)) && (
                  <p className="text-muted-foreground italic text-center py-4">
                    No family members match the current filter.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Life Story & Details Tabs */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="lifestory" className="w-full">
              <TabsList className="grid w-full grid-cols-2 rounded-xl bg-white shadow-md">
                <TabsTrigger value="lifestory">Life Story</TabsTrigger>
                <TabsTrigger value="details">Personal Details</TabsTrigger>
              </TabsList>

              <TabsContent value="lifestory" className="mt-6">
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle style={{ color: 'var(--heritage-forest)' }}>Life Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {person.life_events?.length > 0 ? (
                      <PersonTimeline events={person.life_events} />
                    ) : (
                      <p className="text-center py-8 text-muted-foreground">No life events recorded yet.</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="details" className="mt-6">
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle style={{ color: 'var(--heritage-forest)' }}>Contact & Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {person.is_private ? (
                      <div className="text-center py-12">
                        <EyeOff className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <p className="text-xl text-gray-600">Contact details are hidden</p>
                        <p className="text-muted-foreground mt-2">This profile is marked as private.</p>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-8">
                        {person.phone && (
                          <div className="flex items-center gap-4">
                            <Phone className="w-6 h-6 text-heritage-sage" />
                            <div>
                              <p className="font-medium">Phone</p>
                              <p className="text-muted-foreground">{person.phone}</p>
                            </div>
                          </div>
                        )}
                        {person.email && (
                          <div className="flex items-center gap-4">
                            <Mail className="w-6 h-6 text-heritage-sage" />
                            <div>
                              <p className="font-medium">Email</p>
                              <p className="text-muted-foreground">{person.email}</p>
                            </div>
                          </div>
                        )}
                        {person.address && (
                          <div className="flex items-start gap-4 md:col-span-2">
                            <Home className="w-6 h-6 text-heritage-sage mt-1" />
                            <div>
                              <p className="font-medium">Address</p>
                              <p className="text-muted-foreground whitespace-pre-line">{person.address}</p>
                            </div>
                          </div>
                        )}
                        {!person.phone && !person.email && !person.address && (
                          <p className="text-center text-muted-foreground col-span-2 py-8">
                            No contact information available.
                          </p>
                        )}
                      </div>
                    )}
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