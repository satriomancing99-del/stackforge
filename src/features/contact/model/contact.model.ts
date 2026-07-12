// src/features/contact/model/contact.model.ts
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
}

export type FormState = "idle" | "loading" | "success" | "error";

export const CONTACT_INFO: ContactInfo = {
  email: "dewa.bagusalif@gmail.com",
  github: "https://github.com/satriomancing99-del",
  linkedin: "https://www.linkedin.com/in/dbagusalifr/",
};
