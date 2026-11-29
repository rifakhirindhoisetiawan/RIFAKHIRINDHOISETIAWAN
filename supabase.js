// supabase.js — shim kanonis di root.
// Semua modul (index.html & public/*) import dari sini, BUKAN dari folder kopi/,
// supaya pindah-pindah folder modul tidak memutus path.
// Implementasi asli ada di src/js/supabase.js + supabase-config.js.
export * from "./src/js/supabase.js";
