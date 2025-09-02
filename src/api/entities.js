//import { base44 } from './base44Client';


export const Person = {
    list(created_date) {
        return dummyPersons;
    },
    update(id ,personData) {
       const indx = dummyPersons.findIndex(p => p.id === id);
       if(indx === -1) return null;
       dummyPersons[indx] = personData;
       return personData;
    },

    create(personData){
        const newId = (Math.max(...dummyPersons.map(p => parseInt(p.id))) + 1).toString();
        const newPerson = { id: newId, ...personData };
        dummyPersons.push(newPerson);
        return newPerson;

    },
    delete(personId){
        const indx = dummyPersons.findIndex(p => p.id === personId);
        if(indx === -1) return null;
        dummyPersons.splice(indx, 1);
        return true;
    }

}//base44.entities.Person;



// auth sdk:
export const User = {}//base44.auth;


const dummyLifeEvents = [
    {
        id: "1",
        title: "Graduated from High School",
        description: "Completed high school education.",
        date: "2008-06-15",
        location: "Chicago, USA",
        event_type: "education",
    },
    {
        id: "2",
        title: "Started First Job",
        description: "Joined as a Junior Developer at TechCorp.",
        date: "2010-09-01",
        location: "New York, USA",
        event_type: "career",
    },
    {
        id: "3",
        title: "Got Married",
        description: "Married to Jane Doe.",
        date: "2015-05-20",
        location: "Los Angeles, USA",
        event_type: "marriage",
    },
    {
        id: "4",
        title: "First Child Born",
        description: "Welcomed first child, Emily.",
        date: "2017-03-10",
        location: "San Francisco, USA",
        event_type: "children",
    },
    {
        id: "5",
        title: "Promotion to Senior Developer",
        description: "Promoted to Senior Developer at TechCorp.",
        date: "2018-11-01",
        location: "New York, USA",
        event_type: "career",
    },
    {
        id: "6",
        title: "Family Vacation to Europe",
        description: "Visited France, Italy, and Germany.",
        date: "2019-07-15",
        location: "Europe",
        event_type: "travel",
    },
    {
        id: "7",
        title: "Published a Book",
        description: "Published a book on software development.",
        date: "2020-02-20",
        location: "San Francisco, USA",
        event_type:"achievement",
    },
    {
        id: "8",
        title: "Second Child Born",
        description: "Welcomed second child, Michael.",
        date: "2021-06-10",
        location: "San Francisco, USA",
        event_type: 'children',
    },
    {
        id: "9",
        title: "Started Own Business",
        description: "Founded a startup focused on AI solutions.",
        date: "2022-01-15",
        location: "San Francisco, USA",
        event_type: "career",
    },
    {
        id: "10",
        title: "Won Tech Innovation Award",
        description: "Received an award for outstanding contributions to technology.",
        date: "2023-09-10",
        location: "New York, USA",
        event_type: "achievement",
    },
];

const dummyPersons = [
    {
        id: "101",
        first_name: "John",
        last_name: "Doe",
        maiden_name: "",
        birth_date: "1990-01-01",
        death_date: "",
        gender: "male",
        profile_image: "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
        bio: "A software engineer with a passion for technology.",
        birth_place: "Chicago, USA",
        occupation: "Software Engineer",
        phone: "123-456-7890",
        email: "john.doe@example.com",
        address: "123 Main St, San Francisco, CA, USA",
        spouse_id: "102",
        father_id: "",
        mother_id: "",
        life_events: [dummyLifeEvents[0], dummyLifeEvents[1], dummyLifeEvents[2]],
        created_date: "2023-10-01",
    },
    {
        id: "102",
        first_name: "Jane",
        last_name: "Doe",
        maiden_name: "Smith",
        birth_date: "1992-05-15",
        death_date: "",
        gender: "female",
        profile_image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
        bio: "A creative designer and artist.",
        birth_place: "Los Angeles, USA",
        occupation: "Graphic Designer",
        phone: "987-654-3210",
        email: "jane.doe@example.com",
        address: "123 Main St, San Francisco, CA, USA",
        spouse_id: "101",
        father_id: "",
        mother_id: "",
        life_events: [dummyLifeEvents[3], dummyLifeEvents[5], dummyLifeEvents[6]],
        created_date: "2023-10-01",
    },
    {
        id: "103",
        first_name: "Emily",
        last_name: "Doe",
        maiden_name: "",
        birth_date: "2017-03-10",
        death_date: "",
        gender: "female",
        profile_image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
        bio: "A curious and energetic child.",
        birth_place: "San Francisco, USA",
        occupation: "Student",
        phone: "",
        email: "",
        address: "123 Main St, San Francisco, CA, USA",
        spouse_id: "",
        father_id: "101",
        mother_id: "102",
        life_events: [dummyLifeEvents[3]],
        created_date: "2023-10-01",
    },
    {
        id: "104",
        first_name: "Michael",
        last_name: "Doe",
        maiden_name: "",
        birth_date: "2021-06-10",
        death_date: "",
        gender: "male",
        profile_image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
        bio: "A playful and cheerful child.",
        birth_place: "San Francisco, USA",
        occupation: "Student",
        phone: "",
        email: "",
        address: "123 Main St, San Francisco, CA, USA",
        spouse_id: "103",
        father_id: "",
        mother_id: "",
        life_events: [dummyLifeEvents[7]],
        created_date: "2023-10-01",
    },
];

console.log(dummyPersons);