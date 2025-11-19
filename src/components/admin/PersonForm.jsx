import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Save, XCircle } from "lucide-react";
import { format } from "date-fns";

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
    spouse_id: "",
    father_id: "",
    mother_id: "",
    life_events: []
  });
 

  useEffect(() => {
  console.log("Person prop changed:", person);
  if (person) {
    setFormData({
      ...person,
      life_events: person.life_events || []
    });
  } else {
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
      spouse_id: "",
      father_id: "",
      mother_id: "",
      life_events: []
    });
  }
}, [person]);


  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addLifeEvent = () => {
    setFormData(prev => ({
      ...prev,
      life_events: [...prev.life_events, {
        title: "",
        description: "",
        date: "",
        location: "",
        event_type: "other"
      }]
    }));
  };

  const updateLifeEvent = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      life_events: prev.life_events.map((event, i) => 
        i === index ? { ...event, [field]: value } : event
      )
    }));
  };

  const removeLifeEvent = (index) => {
    setFormData(prev => ({
      ...prev,
      life_events: prev.life_events.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedData = { ...formData };
    
    // Remove empty strings and convert to null for better data consistency
    Object.keys(cleanedData).forEach(key => {
      if (cleanedData[key] === "") {
        cleanedData[key] = null;
      }
    });

    // Filter out incomplete life events
    cleanedData.life_events = cleanedData.life_events.filter(event => 
      event.title.trim() !== "" && event.date !== ""
    );

    onSubmit(cleanedData);
  };

  const availableSpouses = allPeople.filter(p => 
    p._id !== person?._id && 
    p.gender !== formData.gender &&
    !p.spouse_id
  );

  const availableFathers = allPeople.filter(p => 
    p._id !== person?._id && 
    p.gender === "male"
  );

  const availableMothers = allPeople.filter(p => 
    p._id !== person?._id && 
    p.gender === "female"
  );

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle style={{ color: 'var(--heritage-forest)' }}>
          {person ? 'Edit Family Member' : 'Add New Family Member'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--heritage-forest)' }}>
              Basic Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="first_name">First Name *</Label>
                <Input
                  id="first_name"
                  value={formData.first_name}
                  onChange={(e) => handleInputChange('first_name', e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="last_name">Last Name *</Label>
                <Input
                  id="last_name"
                  value={formData.last_name}
                  onChange={(e) => handleInputChange('last_name', e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="maiden_name">Maiden Name</Label>
                <Input
                  id="maiden_name"
                  value={formData.maiden_name}
                  onChange={(e) => handleInputChange('maiden_name', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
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
                  value={formData.birth_date}
                  onChange={(e) => handleInputChange('birth_date', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="death_date">Death Date (if applicable)</Label>
                <Input
                  id="death_date"
                  type="date"
                  value={formData.death_date}
                  onChange={(e) => handleInputChange('death_date', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--heritage-forest)' }}>
              Additional Details
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="birth_place">Birth Place</Label>
                <Input
                  id="birth_place"
                  value={formData.birth_place}
                  onChange={(e) => handleInputChange('birth_place', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="occupation">Occupation</Label>
                <Input
                  id="occupation"
                  value={formData.occupation}
                  onChange={(e) => handleInputChange('occupation', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="profile_image">Profile Image URL</Label>
                <Input
                  id="profile_image"
                  value={formData.profile_image}
                  onChange={(e) => handleInputChange('profile_image', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="bio">Biography</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  className="h-24"
                />
              </div>
            </div>
          </div>

          {/* Family Relationships */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--heritage-forest)' }}>
              Family Relationships
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="spouse">Spouse</Label>
                <Select value={formData.spouse_id || ""} onValueChange={(value) => handleInputChange('spouse_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select spouse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>No spouse</SelectItem>
                    {availableSpouses.map(spouse => (
                      <SelectItem key={spouse._id} value={spouse._id}>
                        {spouse.first_name} {spouse.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="father">Father</Label>
                <Select value={formData.father_id || ""} onValueChange={(value) => handleInputChange('father_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select father" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>No father</SelectItem>
                    {availableFathers.map(father => (
                      <SelectItem key={father._id} value={father._id}>
                        {father.first_name} {father.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            
              <div>
                <Label htmlFor="mother">Mother</Label>
                <Select value={formData.mother_id || ""} onValueChange={(value) => handleInputChange('mother_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select mother" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>No mother</SelectItem>
                    {availableMothers.map(mother => (
                      <SelectItem key={mother._id} value={mother._id}>
                        {mother.first_name} {mother.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {/*<div>
                <Label htmlFor="sibling">sibling</Label>
                <Select value={formData.sibling_id || ""} onValueChange={(value) => handleInputChange('father_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select father" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>No sibling</SelectItem>
                    {availablesiblings.map(sibling => (
                      <SelectItem key={sibling._id} value={sibling._id}>
                        {sibling.first_name} {sibling.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>*/}
            </div>
          </div>

          {/* Life Events */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ color: 'var(--heritage-forest)' }}>
                Life Events
              </h3>
              <Button
                type="button"
                variant="outline"
                onClick={addLifeEvent}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Event
              </Button>
            </div>

            <div className="space-y-4">
              {formData.life_events.map((event, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="outline">{event.event_type.replace('_', ' ')}</Badge>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeLifeEvent(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Event Title</Label>
                      <Input
                        value={event.title}
                        onChange={(e) => updateLifeEvent(index, 'title', e.target.value)}
                        placeholder="e.g., Graduated from University"
                      />
                    </div>
                    <div>
                      <Label>Event Type</Label>
                      <Select
                        value={event.event_type}
                        onValueChange={(value) => updateLifeEvent(index, 'event_type', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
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
                      <Input
                        type="date"
                        value={event.date}
                        onChange={(e) => updateLifeEvent(index, 'date', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Location</Label>
                      <Input
                        value={event.location}
                        onChange={(e) => updateLifeEvent(index, 'location', e.target.value)}
                        placeholder="e.g., New York, NY"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Description</Label>
                      <Textarea
                        value={event.description}
                        onChange={(e) => updateLifeEvent(index, 'description', e.target.value)}
                        className="h-20"
                        placeholder="Describe this life event..."
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex items-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex items-center gap-2"
              style={{ backgroundColor: 'var(--heritage-forest)', color: 'white' }}
            >
              <Save className="w-4 h-4" />
              {person ? 'Update' : 'Create'} Person
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}