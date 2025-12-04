export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'customer' | 'admin';
}

export interface Car {
  id: string;
  name: string;
  year: number;
  make: string;
  model: string;
  description: string;
  price_per_day: number;
  transmission: 'Manual' | 'Automatic';
  body_style: string;
  seats: number;
  color: string;
  image_url: string;
  additional_images?: string[];
  features?: string[];
  status: 'available' | 'rented' | 'maintenance';
  created_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  car_id: string;
  start_date: string;
  end_date: string;
  total_days: number;
  total_price: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  pickup_location: string;
  dropoff_location: string;
  notes?: string;
  created_at: string;
  // Joined fields
  car_name?: string;
  year?: number;
  make?: string;
  model?: string;
  image_url?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}