
const baseApiUrl = import.meta.env.VITE_BASE_API_URL;

console.log("Base API URL =", import.meta.env.VITE_BASE_API_URL);


console.log(" Basee api url ",baseApiUrl)

export const Person = {
    async list(created_date) {
       try {
        const response = await fetch(`${baseApiUrl}/persons`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return result;
       } catch (error) {
        console.error('Error fetching data:', error);
        return [];
       }
    },
    async update(id ,personData) {
        try {
            const requestOptions = {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(personData)
            };
            const response = await fetch(`${baseApiUrl}/person/${id}`,requestOptions);
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            return result;
           } catch (error) {
            console.error('Error fetching data:', error);
            return [];
           }
    },

    async create(personData){

        try {
            const requestOptions = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(personData)
            };
           
            const response = await fetch(`${baseApiUrl}/persons`,requestOptions);
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            return result.person;
           } catch (error) {
            console.error('Error fetching data:', error);
            return [];
           }

    },
    async delete(personId){
        try {
            const response = await fetch(`${baseApiUrl}/persons/${personId}`,{ method: 'DELETE'});
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            return result;
           } catch (error) {
            console.error('Error fetching data:', error);
            return [];
           }
    }

}//base44.entities.Person;



// auth sdk:
export const User = {}//base44.auth;
