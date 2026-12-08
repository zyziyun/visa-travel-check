import type { ScenarioCopy } from '../../pages/scenario';

const es: ScenarioCopy = {
  assumes: 'Supone que todo lo demás está en orden: I-94 vigente, pasaporte vigente, estatus mantenido y ninguna solicitud de nueva visa.',
  gettingIn: (name: string) => `Cómo entrar: ${name} con pasaporte chino`,
  details: 'Fuente y detalles',
  documents: 'Documentos que debe llevar',
  steps: 'Qué hacer',
  faq: 'Preguntas frecuentes',
  myCase: 'Cambiar las respuestas para que coincidan con mi caso',
  footer: 'Esta es una autoevaluación basada en las reglas oficiales. No es asesoría legal ni garantiza su admisión.',
};

export default es;
