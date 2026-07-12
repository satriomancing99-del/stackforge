// src/features/contact/viewmodel/useContactViewModel.ts
"use client";

import { useState, FormEvent } from "react";
import { CONTACT_INFO, ContactMessage, FormState } from "../model/contact.model";

export function useContactViewModel() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: "",
    email: "",
    message: "",
  });

  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof ContactMessage, string>>>({});

  // Input changes
  const handleInputChange = (field: keyof ContactMessage, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for that field
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Validation rules (triggered inside VM)
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ContactMessage, string>> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit action
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormState("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "2f24e138-7c6b-4e1d-bf18-f6434be21f36",
          name: formData.name,
          email: formData.email,
          message: `${formData.message}\n\nSent from StackForge Portfolio`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormState("success");
        setFormData({ name: "", email: "", message: "" }); // Reset form
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const resetFormState = () => setFormState("idle");

  return {
    formData,
    formState,
    errors,
    contactInfo: CONTACT_INFO,
    handleInputChange,
    handleSubmit,
    resetFormState,
  };
}
