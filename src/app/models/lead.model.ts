export interface Contact {
  name: string;
  email: string;
  phone: string;
}

export interface Vehicle {
  maker: string;
  model: string;
  year: number;
  license_plate?: string;
}

export interface Lead {
  id: string;
  workshops_id: number;
  service_type: string;
  start_at: string;
  end_at: string;
  contact: Contact;
  vehicle?: Vehicle;
}

export interface LeadPayload {
  workshop_id: number;
  service_type: number;
  start_at: string;
  duration: string;
  contact: Contact;
  vehicle?: Vehicle | null;
}
