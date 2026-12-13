export type AttendanceColumnKey =
  | "w2_0916"
  | "w3_0923"
  | "w4_0930"
  | "w5_1007"
  | "w6_1014"
  | "w7_1021"
  | "w8_1028"
  | "w9_1104"
  | "w11_1118"
  | "w12_1125"
  | "w13_1202"
  | "w14_1209"
  | "w15_1216"
  | "w16_1223";

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  student_id: string;
  w2_0916: boolean | null;
  w3_0923: boolean | null;
  w4_0930: boolean | null;
  w5_1007: boolean | null;
  w6_1014: boolean | null;
  w7_1021: boolean | null;
  w8_1028: boolean | null;
  w9_1104: boolean | null;
  w11_1118: boolean | null;
  w12_1125: boolean | null;
  w13_1202: boolean | null;
  w14_1209: boolean | null;
  w15_1216: boolean | null;
  w16_1223: boolean | null;
  hw1: number | string | null;
  hw2: number | string | null;
  hw3: number | string | null;
  hw4: number | string | null;
  hw5: number | string | null;
  midterm: number | string | null;
  final: number | string | null;
  bonus_points: number | string | null;
  bonus_note: string | null;
  [key: string]: unknown;
}

export interface MessageRecord {
  id: string;
  student_id: string;
  display_name: string;
  content: string;
  teacher_reply: string | null;
  is_visible: boolean;
  created_at: string;
}

export interface PublicMessage {
  id: string;
  display_name: string;
  content: string;
  teacher_reply: string | null;
  created_at: string;
  is_mine: boolean;
}
