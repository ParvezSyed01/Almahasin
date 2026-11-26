import { Send } from 'lucide-react';

export const FORM_ORDER = ['enquiry'];

export const FORM_CONFIGS = {
  enquiry: {
    id: 'enquiry',
    tab: 'Request a call back',
    submitLabel: 'Send enquiry',
    icon: Send,
    fields: [
      {
        name: 'name',
        label: 'Your name',
        placeholder: 'Full name',
        autoComplete: 'name',
        required: 'Your name is required',
      },
      {
        name: 'contact',
        label: 'Email or phone',
        placeholder: 'How should we reach you?',
        required: 'Email or phone is required',
      },
      {
        name: 'service',
        label: "I'm interested in",
        placeholder: 'Choose a service',
        required: 'Please choose a service',
        options: ['Study Abroad', 'PRO Services', 'HR Services'],
      },
      {
        name: 'message',
        label: 'How can we help?',
        placeholder: 'A short description of your enquiry',
      },
    ],
  },
};