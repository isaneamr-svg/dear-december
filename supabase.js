
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://eqjgfvmgbaaozzymseoj.supabase.co";

const supabaseKey = "sb_publishable_MsTVw8S75KZ22bPQ5vOcGQ_Pds0hG_j";

export const supabase = createClient(supabaseUrl, supabaseKey);
