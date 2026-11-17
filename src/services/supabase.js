import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://igmnvxrwyzdfrpwoyfjo.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnbW52eHJ3eXpkZnJwd295ZmpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk3MDk4NzYsImV4cCI6MjEwNTI4NTg3Nn0.mnr1BWtdhiInygwrTv7hYpfLwWTTcZst-1rLyh65m2w";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
