import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://uqoqlprowbhkmgirutvr.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVxb3FscHJvd2Joa21naXJ1dHZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NjE3MDUsImV4cCI6MjA2NzUzNzcwNX0.T0Nh3xIKMGdvL1bbjfWu9zj1-qAB4J_MTmld5vphrKE';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };