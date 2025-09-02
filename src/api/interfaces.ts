


export enum EGender {
    MALE = "male",
    FEMALE = "female",
    OTHER = "other"
}

export enum EEventType {
    BIRTH = "birth",
    DEATH = "death",
    MARRIAGE = "marriage",
    DIVORCE = "divorce",
    OTHER = "other",
    EDUCATION = "education",
    CAREER = "career",
    CHILDREN = "children",
    ACHIEVEMENT = "achievement",
    TRAVEL = "travel"
}
export interface ILifeEvent {
    id: string;
    title: string;
    description: string;
    date:string;
    location: string;
    event_type: EEventType;
}
export interface IPerson {
    id: string;
    first_name: string;
    last_name: string;
    maiden_name: string;
    birth_date: string;
    death_date: string;
    gender: EGender;
    profile_image: string;
    bio: string;
    birth_place: string;
    occupation: string;
    phone: string;
    email: string;
    address: string;
    spouse_id: string;
    father_id: string;
    mother_id: string;
    life_events: ILifeEvent[]
    created_date: string;
}