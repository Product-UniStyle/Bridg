import { useState } from 'react';

// Web address of the Google script that saves leads to the sheet and emails them.
// It is public by design: it can only add leads, not read them.
const LEADS_URL: string =
  import.meta.env.VITE_LEADS_URL ??
  'https://script.google.com/macros/s/AKfycbxdjMO03Fv8wmQQI_QKSBKIysDsCd1eHP-LpD4UZiHcJpn09_rnfvyqIep7x833QJjhPQ/exec';

const MAX_CV_BYTES = 5 * 1024 * 1024;

export interface Lead {
  form: string;
  name: string;
  email: string;
  phone?: string;
  country?: string;
  regarding?: string;
  message?: string;
  details?: Record<string, string>;
}

function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function useLeadForm() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Returns true only when the lead was really saved. */
  const sendLead = async (lead: Lead, cv?: File | null): Promise<boolean> => {
    if (sending) return false;
    if (cv && cv.size > MAX_CV_BYTES) {
      setError('Your CV is too big. Please upload a file smaller than 5 MB.');
      return false;
    }

    setSending(true);
    setError(null);
    try {
      const body = {
        ...lead,
        cv: cv ? { name: cv.name, data: await readAsBase64(cv) } : undefined,
      };
      // Sent as plain text because Google scripts reject the browser's JSON pre-check.
      const response = await fetch(LEADS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body),
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.error);
      return true;
    } catch (err) {
      console.error('Form was not sent:', err);
      setError('Sorry, this could not be sent. Please check your details and try again.');
      return false;
    } finally {
      setSending(false);
    }
  };

  return { sending, error, sendLead };
}
