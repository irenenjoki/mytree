//PersnForm.jsx
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Save, XCircle, AlertTriangle, Lock } from "lucide-react";

export default function PersonForm({ person, allPeople, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    maiden_name: "",
    birth_date: "",
    death_date: "",
    gender: "",
    profile_image: "",
    bio: "",
    birth_place: "",
    occupation: "",
    phone: "",
    email: "",
    address: "",
    is_private: false,
    life_events: [],
    relationships: [],
  });

  // Load person data (including legacy migration)
  useEffect(() => {
    if (person) {
      const migratedRelationships = [];

      if (person.spouse_id) {
        migratedRelationships.push({
          type: "spouse",
          person_id: person.spouse_id,
          start_date: null,
          end_date: null,
          notes: "",
        });
      }
      if (person.father_id) {
        migratedRelationships.push({
          type: "biological_father",
          person_id: person.father_id,
        });
      }
      if (person.mother_id) {
        migratedRelationships.push({
          type: "biological_mother",
          person_id: person.mother_id,
        });
      }

      setFormData({
        ...person,
        is_private: person.is_private || false,
        life_events: person.life_events || [],
        relationships: person.relationships
          ? [...person.relationships]
          : migratedRelationships,
      });
    } else {
      // New person – reset everything
      setFormData({
        first_name: "",
        last_name: "",
        maiden_name: "",
        birth_date: "",
        death_date: "",
        gender: "",
        profile_image: "",
        bio: "",
        birth_place: "",
        occupation: "",
        phone: "",
        email: "",
        address: "",
        is_private: false,
        life_events: [],
        relationships: [],
      });
    }
  }, [person]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Relationship helpers
  const addRelationship = (defaultType = "biological_child") => {
    const newRel =
      defaultType.includes("spouse") || defaultType.includes("partner")
        ? {
            type: defaultType,
            person_id: "",
            start_date: "",
            end_date: "",
            notes: "",
          }
        : { type: defaultType, person_id: "" };

    setFormData((prev) => ({
      ...prev,
      relationships: [...prev.relationships, newRel],
    }));
  };

  const updateRelationship = (index, updates) => {
    setFormData((prev) => ({
      ...prev,
      relationships: prev.relationships.map((rel, i) =>
        i === index ? { ...rel, ...updates } : rel
      ),
    }));
  };

  const removeRelationship = (index) => {
    setFormData((prev) => ({
      ...prev,
      relationships: prev.relationships.filter((_, i) => i !== index),
    }));
  };

  // Life events helpers
  const addLifeEvent = () => {
    setFormData((prev) => ({
      ...prev,
      life_events: [
        ...prev.life_events,
        {
          title: "",
          description: "",
          date: "",
          location: "",
          event_type: "other",
        },
      ],
    }));
  };

  const updateLifeEvent = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      life_events: prev.life_events.map((event, i) =>
        i === index ? { ...event, [field]: value } : event
      ),
    }));
  };

  const removeLifeEvent = (index) => {
    setFormData((prev) => ({
      ...prev,
      life_events: prev.life_events.filter((_, i) => i !== index),
    }));
  };

  // Validation helpers
  const currentPersonId = person?._id;
  const birthDate = formData.birth_date ? new Date(formData.birth_date) : null;

  const getRelationshipWarning = (rel, index) => {
    if (!rel.person_id) return null;

    // Cannot link to self
    if (rel.person_id === currentPersonId) {
      return "A person cannot be related to themselves.";
    }

    // Duplicate exact relationship
    const isDuplicate = formData.relationships.some(
      (r, i) =>
        i !== index && r.type === rel.type && r.person_id === rel.person_id
    );
    if (isDuplicate) {
      return "This exact relationship is already added.";
    }

    // Parent born after this person
    if (rel.type.includes("father") || rel.type.includes("mother")) {
      const parent = allPeople.find((p) => p._id === rel.person_id);
      if (
        parent?.birth_date &&
        birthDate &&
        new Date(parent.birth_date) > birthDate
      ) {
        return `${parent.first_name} was born after this person — cannot be a parent.`;
      }
    }

    // Child born before this person
    if (rel.type.includes("child")) {
      const child = allPeople.find((p) => p._id === rel.person_id);
      if (
        child?.birth_date &&
        birthDate &&
        new Date(child.birth_date) < birthDate
      ) {
        return `${child.first_name} was born before this person — cannot be their child.`;
      }
    }

    return null;
  };

  const hasCircularRelationship = () => {
    if (!currentPersonId) return false;

    const graph = {};

    // Build graph from existing data
    allPeople.forEach((p) => {
      (p.relationships || []).forEach((rel) => {
        if (rel.type.includes("father") || rel.type.includes("mother")) {
          if (!graph[rel.person_id]) graph[rel.person_id] = [];
          graph[rel.person_id].push(p._id);
        }
        if (rel.type.includes("child")) {
          if (!graph[p._id]) graph[p._id] = [];
          graph[p._id].push(rel.person_id);
        }
      });
    });

    // Add proposed changes
    formData.relationships.forEach((rel) => {
      if (rel.type.includes("father") || rel.type.includes("mother")) {
        if (!graph[rel.person_id]) graph[rel.person_id] = [];
        graph[rel.person_id].push(currentPersonId);
      }
      if (rel.type.includes("child")) {
        if (!graph[currentPersonId]) graph[currentPersonId] = [];
        graph[currentPersonId].push(rel.person_id);
      }
    });

    // DFS cycle detection
    const visited = new Set();
    const recStack = new Set();

    const dfs = (node) => {
      visited.add(node);
      recStack.add(node);

      const children = graph[node] || [];
      for (const child of children) {
        if (!visited.has(child)) {
          if (dfs(child)) return true;
        } else if (recStack.has(child)) {
          return true;
        }
      }
      recStack.delete(node);
      return false;
    };

    return dfs(currentPersonId);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = [];

    formData.relationships.forEach((rel, idx) => {
      const warning = getRelationshipWarning(rel, idx);
      if (warning) errors.push(`Relationship #${idx + 1}: ${warning}`);
    });

    if (hasCircularRelationship()) {
      errors.push("This creates a loop in the family tree (e.g., someone would be their own ancestor).");
    }

    if (errors.length > 0) {
      alert("Cannot save — please fix the following issues:\n\n" + errors.join("\n"));
      return;
    }

    // Clean data before submit
    const cleanedData = { ...formData };
    Object.keys(cleanedData).forEach((key) => {
      if (typeof cleanedData[key] === "string" && cleanedData[key].trim() === "") {
        cleanedData[key] = null;
      }
    });

    cleanedData.relationships = cleanedData.relationships.filter(
      (rel) => rel.person_id && rel.person_id !== ""
    );

    cleanedData.life_events = cleanedData.life_events.filter(
      (event) => event.title?.trim() && event.date
    );

    onSubmit(cleanedData);
  };

  const availablePeople = allPeople.filter((p) => p._id !== person?._id);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle style={{ color: "var(--heritage-forest)" }}>
          {person ? "Edit Family Member" : "Add New Family Member"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--heritage-forest)" }}>
              Basic Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="first_name">First Name *</Label>
                <Input
                  id="first_name"
                  value={formData.first_name || ""}
                  onChange={(e) => handleInputChange("first_name", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="last_name">Last Name *</Label>
                <Input
                  id="last_name"
                  value={formData.last_name || ""}
                  onChange={(e) => handleInputChange("last_name", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="maiden_name">Maiden Name</Label>
                <Input
                  id="maiden_name"
                  value={formData.maiden_name || ""}
                  onChange={(e) => handleInputChange("maiden_name", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select
                  value={formData.gender || ""}
                  onValueChange={(value) => handleInputChange("gender", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="birth_date">Birth Date</Label>
                <Input
                  id="birth_date"
                  type="date"
                  value={formData.birth_date || ""}
                  onChange={(e) => handleInputChange("birth_date", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="death_date">Death Date</Label>
                <Input
                  id="death_date"
                  type="date"
                  value={formData.death_date || ""}
                  onChange={(e) => handleInputChange("death_date", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--heritage-forest)" }}>
              Additional Details
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="birth_place">Birth Place</Label>
                <Input
                  id="birth_place"
                  value={formData.birth_place || ""}
                  onChange={(e) => handleInputChange("birth_place", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="occupation">Occupation</Label>
                <Input
                  id="occupation"
                  value={formData.occupation || ""}
                  onChange={(e) => handleInputChange("occupation", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone || ""}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email || ""}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address || ""}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="profile_image">Profile Image URL</Label>
                <Input
                  id="profile_image"
                  value={formData.profile_image || ""}
                  onChange={(e) => handleInputChange("profile_image", e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="bio">Biography</Label>
                <Textarea
                  id="bio"
                  value={formData.bio || ""}
                  onChange={(e) => handleInputChange("bio", e.target.value)}
                  className="h-32"
                />
              </div>
              <div className="md:col-span-2 p-6 bg-amber-50 border border-amber-200 rounded-xl">
                <Label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_private}
                    onChange={(e) => handleInputChange("is_private", e.target.checked)}
                    className="w-6 h-6 rounded text-heritage-forest focus:ring-heritage-gold border-2"
                  />
                  <span className="flex items-center gap-2 font-semibold text-lg">
                    <Lock className="w-5 h-5 text-amber-700" />
                    Mark this profile as private
                  </span>
                </Label>
                <p className="text-sm text-amber-800 mt-3 ml-9 leading-relaxed">
                  When enabled, sensitive information will be hidden from non-collaborators.
                  Only approved family members will see full details.
                </p>
              </div>
            </div>
          </div>

          {/* Family Relationships */}
          <div>
            <h3 className="text-lg font-semibold mb-6" style={{ color: "var(--heritage-forest)" }}>
              Family Relationships
            </h3>

            {/* Spouses & Partners */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <Label className="text-base font-medium">Spouses & Partners</Label>
                <Button type="button" variant="outline" size="sm" onClick={() => addRelationship("spouse")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Spouse/Partner
                </Button>
              </div>
              <div className="space-y-4">
                {formData.relationships
                  .filter((r) => ["spouse", "ex_spouse", "partner"].includes(r.type))
                  .map((rel, idx) => {
                    const globalIdx = formData.relationships.findIndex((r) => r === rel);
                    const warning = getRelationshipWarning(rel, globalIdx);
                    return (
                      <Card key={globalIdx} className={`p-4 ${warning ? "border-orange-400" : ""}`}>
                        <div className="flex justify-between items-start mb-3">
                          <Badge variant="secondary">{rel.type.replace("_", " ")}</Badge>
                          <Button type="button" variant="ghost" size="icon" onClick={() => removeRelationship(globalIdx)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                        {warning && (
                          <div className="flex items-center gap-2 text-orange-600 text-sm mb-4">
                            <AlertTriangle className="w-4 h-4" />
                            <span>{warning}</span>
                          </div>
                        )}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Relationship Type</Label>
                            <Select value={rel.type} onValueChange={(v) => updateRelationship(globalIdx, { type: v })}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="spouse">Current Spouse</SelectItem>
                                <SelectItem value="ex_spouse">Ex-Spouse</SelectItem>
                                <SelectItem value="partner">Partner</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Person</Label>
                            <Select value={rel.person_id || ""} onValueChange={(v) => updateRelationship(globalIdx, { person_id: v })}>
                              <SelectTrigger><SelectValue placeholder="Select person" /></SelectTrigger>
                              <SelectContent>
                                {availablePeople.map((p) => (
                                  <SelectItem key={p._id} value={p._id}>
                                    {p.first_name} {p.last_name} {p.maiden_name && `(${p.maiden_name})`}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Start Date</Label>
                            <Input type="date" value={rel.start_date || ""} onChange={(e) => updateRelationship(globalIdx, { start_date: e.target.value })} />
                          </div>
                          <div>
                            <Label>End Date</Label>
                            <Input type="date" value={rel.end_date || ""} onChange={(e) => updateRelationship(globalIdx, { end_date: e.target.value })} />
                          </div>
                          <div className="md:col-span-2">
                            <Label>Notes</Label>
                            <Input value={rel.notes || ""} onChange={(e) => updateRelationship(globalIdx, { notes: e.target.value })} />
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                {formData.relationships.filter((r) => ["spouse", "ex_spouse", "partner"].includes(r.type)).length === 0 && (
                  <p className="text-sm text-muted-foreground italic">No spouses or partners added yet.</p>
                )}
              </div>
            </div>

            {/* Parents */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <Label className="text-base font-medium">Parents</Label>
                <Button type="button" variant="outline" size="sm" onClick={() => addRelationship("biological_father")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Parent
                </Button>
              </div>
              <div className="space-y-4">
                {formData.relationships
                  .filter((r) => r.type.includes("father") || r.type.includes("mother"))
                  .map((rel, idx) => {
                    const globalIdx = formData.relationships.findIndex((r) => r === rel);
                    const warning = getRelationshipWarning(rel, globalIdx);
                    return (
                      <Card key={globalIdx} className={`p-4 ${warning ? "border-orange-400" : ""}`}>
                        <div className="flex justify-between items-start mb-3">
                          <Badge variant="secondary">
                            {rel.type.replace(/_/g, " ").replace("father", "Father").replace("mother", "Mother")}
                          </Badge>
                          <Button type="button" variant="ghost" size="icon" onClick={() => removeRelationship(globalIdx)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                        {warning && (
                          <div className="flex items-center gap-2 text-orange-600 text-sm mb-4">
                            <AlertTriangle className="w-4 h-4" />
                            <span>{warning}</span>
                          </div>
                        )}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Relationship Type</Label>
                            <Select value={rel.type} onValueChange={(v) => updateRelationship(globalIdx, { type: v })}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="biological_father">Biological Father</SelectItem>
                                <SelectItem value="adoptive_father">Adoptive Father</SelectItem>
                                <SelectItem value="step_father">Step-Father</SelectItem>
                                <SelectItem value="foster_father">Foster Father</SelectItem>
                                <SelectItem value="biological_mother">Biological Mother</SelectItem>
                                <SelectItem value="adoptive_mother">Adoptive Mother</SelectItem>
                                <SelectItem value="step_mother">Step-Mother</SelectItem>
                                <SelectItem value="foster_mother">Foster Mother</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Person</Label>
                            <Select value={rel.person_id || ""} onValueChange={(v) => updateRelationship(globalIdx, { person_id: v })}>
                              <SelectTrigger><SelectValue placeholder="Select parent" /></SelectTrigger>
                              <SelectContent>
                                {availablePeople.map((p) => (
                                  <SelectItem key={p._id} value={p._id}>
                                    {p.first_name} {p.last_name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                {formData.relationships.filter((r) => r.type.includes("father") || r.type.includes("mother")).length === 0 && (
                  <p className="text-sm text-muted-foreground italic">No parents added yet.</p>
                )}
              </div>
            </div>

            {/* Children – with quick bulk add */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <Label className="text-base font-medium">Children</Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addRelationship("biological_child")}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add One Child
                  </Button>
                  <Select
                    onValueChange={(value) => {
                      if (value && value !== "placeholder") {
                        addRelationship("biological_child");
                        // Set the person_id on the newly added relationship
                        setTimeout(() => {
                          const lastIdx = formData.relationships.length;
                          updateRelationship(lastIdx - 1, { person_id: value });
                        }, 0);
                      }
                    }}
                  >
                    <SelectTrigger className="w-64">
                      <SelectValue placeholder="Quick add children..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="placeholder" disabled>
                        Select a child to add quickly
                      </SelectItem>
                      {availablePeople
                        .filter(
                          (p) =>
                            !formData.relationships.some(
                              (r) => r.type.includes("child") && r.person_id === p._id
                            )
                        )
                        .map((p) => (
                          <SelectItem key={p._id} value={p._id}>
                            {p.first_name} {p.last_name}{" "}
                            {p.birth_date && `(${new Date(p.birth_date).getFullYear()})`}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {formData.relationships
                  .filter((r) => r.type.includes("child"))
                  .map((rel, idx) => {
                    const globalIdx = formData.relationships.findIndex((r) => r === rel);
                    const warning = getRelationshipWarning(rel, globalIdx);
                    const childPerson = allPeople.find((p) => p._id === rel.person_id);

                    return (
                      <Card
                        key={globalIdx}
                        className={`p-4 transition-all ${warning ? "border-orange-400 shadow-orange-200" : "border-gray-200"}`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary">
                              {rel.type.replace(/_/g, " ").replace("child", "Child")}
                            </Badge>
                            {childPerson && (
                              <span className="text-sm font-medium text-gray-700">
                                {childPerson.first_name} {childPerson.last_name}
                              </span>
                            )}
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeRelationship(globalIdx)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>

                        {warning && (
                          <div className="flex items-center gap-2 text-orange-600 text-sm mb-4">
                            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                            <span>{warning}</span>
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label>Relationship Type</Label>
                            <Select
                              value={rel.type}
                              onValueChange={(v) => updateRelationship(globalIdx, { type: v })}
                            >
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="biological_child">Biological Child</SelectItem>
                                <SelectItem value="adopted_child">Adopted Child</SelectItem>
                                <SelectItem value="step_child">Step-Child</SelectItem>
                                <SelectItem value="foster_child">Foster Child</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Child</Label>
                            <Select
                              value={rel.person_id || ""}
                              onValueChange={(v) => updateRelationship(globalIdx, { person_id: v })}
                            >
                              <SelectTrigger><SelectValue placeholder="Select child" /></SelectTrigger>
                              <SelectContent>
                                {availablePeople.map((p) => (
                                  <SelectItem key={p._id} value={p._id}>
                                    {p.first_name} {p.last_name}{" "}
                                    {p.maiden_name && `(${p.maiden_name})`}
                                    {p.birth_date && ` • ${new Date(p.birth_date).getFullYear()}`}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </Card>
                    );
                  })}

                {formData.relationships.filter((r) => r.type.includes("child")).length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="italic">No children added yet.</p>
                    <p className="text-sm mt-2">Use the dropdown above to add children quickly.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Life Events */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ color: "var(--heritage-forest)" }}>
                Life Events
              </h3>
              <Button type="button" variant="outline" onClick={addLifeEvent} className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Event
              </Button>
            </div>
            <div className="space-y-4">
              {formData.life_events.map((event, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="outline">{event.event_type.replace("_", " ")}</Badge>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeLifeEvent(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Event Title</Label>
                      <Input value={event.title || ""} onChange={(e) => updateLifeEvent(index, "title", e.target.value)} />
                    </div>
                    <div>
                      <Label>Event Type</Label>
                      <Select value={event.event_type} onValueChange={(value) => updateLifeEvent(index, "event_type", value)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="birth">Birth</SelectItem>
                          <SelectItem value="education">Education</SelectItem>
                          <SelectItem value="career">Career</SelectItem>
                          <SelectItem value="marriage">Marriage</SelectItem>
                          <SelectItem value="children">Children</SelectItem>
                          <SelectItem value="achievement">Achievement</SelectItem>
                          <SelectItem value="travel">Travel</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Date</Label>
                      <Input type="date" value={event.date || ""} onChange={(e) => updateLifeEvent(index, "date", e.target.value)} />
                    </div>
                    <div>
                      <Label>Location</Label>
                      <Input value={event.location || ""} onChange={(e) => updateLifeEvent(index, "location", e.target.value)} />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Description</Label>
                      <Textarea value={event.description || ""} onChange={(e) => updateLifeEvent(index, "description", e.target.value)} className="h-20" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6">
            <Button type="button" variant="outline" onClick={onCancel} className="flex items-center gap-2">
              <XCircle className="w-4 h-4" />
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex items-center gap-2"
              style={{ backgroundColor: "var(--heritage-forest)", color: "white" }}
            >
              <Save className="w-4 h-4" />
              {person ? "Update" : "Create"} Person
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}