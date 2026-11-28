
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://udomnvsizziszpagyzqc.supabase.co";

const supabaseKey = "sb_publishable_IdDmW-RvzdlyxXKuef4-8Q_4irBI1Bc";

export const supabase = createClient(supabaseUrl, supabaseKey);
