/* ===== CONFIGURACIÓN DEL CURSO CAFINORTE =====
   Este es el ÚNICO archivo que usted edita. Guárdelo en la misma carpeta que index.html. */
var CN_CONFIG={
  /* Proyecto de Supabase: Project Settings > API */
  api:"https://nvfmccapyprtlallumgh.supabase.co",
  key:"sb_publishable_cRuKKmax7Ln_Utjy_nA9YA_eaN911NQ",   /* clave pública: la "anon public" (empieza por eyJ...) o la "publishable" (sb_publishable_...). NUNCA la service_role / secret. */

  /* Datos del certificado (opcionales) */
  gerente:"",   /* nombre del gerente, sale bajo la firma */
  cargo:"Gerente",
  whatsapp:"",  /* número de la cooperativa con 57, ej. "573001234567"; vacío = la persona elige el contacto */
  horas:3,      /* intensidad horaria que dice el certificado (debe ser igual a config.horas en la base) */
  minimo:70     /* % mínimo para aprobar (debe ser igual a config.minimo en la base) */
};
