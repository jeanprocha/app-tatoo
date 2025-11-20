// User Types
export type UserRole = 'client' | 'tattooer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

// Tattooer Types
export type TattooStyle = 
  | 'old-school'
  | 'maori'
  | 'fine-line'
  | 'realism'
  | 'geometric'
  | 'watercolor'
  | 'japanese'
  | 'tribal'
  | 'minimalist'
  | 'other';

export interface Tattooer extends User {
  role: 'tattooer';
  bio?: string;
  styles: TattooStyle[];
  averagePrice: number;
  serviceType: 'studio' | 'mobile' | 'both';
  studioAddress?: Address;
  rating: number;
  totalReviews: number;
  verified: boolean;
  portfolio: PortfolioItem[];
}

export interface PortfolioItem {
  id: string;
  imageUrl: string;
  style: TattooStyle;
  tags?: string[];
  createdAt: string;
}

// Location Types
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  latitude: number;
  longitude: number;
}

// Appointment Types
export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Appointment {
  id: string;
  tattooerId: string;
  clientId: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  description?: string;
  estimatedPrice?: number;
  createdAt: string;
}

// Review Types
export interface Review {
  id: string;
  appointmentId: string;
  tattooerId: string;
  clientId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

// Chat Types
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  text?: string;
  imageUrl?: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  updatedAt: string;
}

