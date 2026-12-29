export interface MonthlyTimeSlot {
  label: string;
  months: number[];
  start_time: string; // "HH:mm" 24h format
  end_time: string;   // "HH:mm" 24h format
}

export interface Preferences {
  id: number;
  season_start_month: number;
  season_start_day: number;
  season_end_month: number;
  season_end_day: number;
  available_days: number[];
  default_spots: number;
  monthly_time_slots: MonthlyTimeSlot[];
  course_price_adult: number;
  course_price_child: number;
  updated_at: string;
}

export interface DateOverride {
  id: string;
  date: string; // YYYY-MM-DD
  available_spots: number | null; // NULL = use default, 0 = closed; non-zero also opens dates outside the schedule
  note: string | null;
  created_at: string;
}

export interface DateOverridePublic {
  date: string; // YYYY-MM-DD
  available_spots: number; // resolved (never null)
  note: string | null;
}

export interface BookingPreferences {
  preferences: Preferences;
  dateOverrides: DateOverridePublic[];
}
