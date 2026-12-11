export type Card = { id: number; nombre: string; emoji: string; verso: string };

export const CARDS: Card[] = [
  { id: 0, nombre: "El Bug", emoji: "🐛", verso: "¡El que nunca se va!" },
  { id: 1, nombre: "El Deploy del Viernes", emoji: "🚀", verso: "¡Ahí te encargo el finde!" },
  { id: 2, nombre: "La Base de Datos", emoji: "🗄️", verso: "La que todo lo guarda" },
  { id: 3, nombre: "El Café", emoji: "☕", verso: "El combustible del dev" },
  { id: 4, nombre: "El Merge Conflict", emoji: "⚔️", verso: "¡Pleito de comadres!" },
  { id: 5, nombre: "El Stack Overflow", emoji: "📚", verso: "El compadre que todo sabe" },
  { id: 6, nombre: "La IA", emoji: "🤖", verso: "La que te escribe la tarea" },
  { id: 7, nombre: "El Becario", emoji: "🐣", verso: "¡El que tumbó producción!" },
  { id: 8, nombre: "La Nube", emoji: "☁️", verso: "Ni se ve ni se toca" },
  { id: 9, nombre: "El Commit", emoji: "✅", verso: "«Ahora sí ya quedó»" },
  { id: 10, nombre: "El 404", emoji: "👻", verso: "El que nunca está" },
  { id: 11, nombre: "El Login", emoji: "🔐", verso: "¿Y tú quién eres?" },
  { id: 12, nombre: "El Realtime", emoji: "⚡", verso: "¡Chisme al instante!" },
  { id: 13, nombre: "El Pato de Goma", emoji: "🦆", verso: "El que escucha sin juzgar" },
  { id: 14, nombre: "La Daily", emoji: "📅", verso: "¿Y tú qué hiciste ayer?" },
  { id: 15, nombre: "El Timeout", emoji: "⏳", verso: "Se cansó de esperar" },
  { id: 16, nombre: "El Hotfix", emoji: "🩹", verso: "Curita de emergencia" },
  { id: 17, nombre: "La Terminal", emoji: "💻", verso: "La pantalla negra que da miedo" },
  { id: 18, nombre: "El Elefante", emoji: "🐘", verso: "Viejo pero bien macizo" },
  { id: 19, nombre: "El Legacy", emoji: "🦖", verso: "Nadie lo entiende, nadie lo toca" },
  { id: 20, nombre: "El Product Manager", emoji: "📋", verso: "«¿Y si le movemos tantito?»" },
  { id: 21, nombre: "El Localhost", emoji: "🏠", verso: "«En mi máquina sí jala»" },
  { id: 22, nombre: "La Documentación", emoji: "📜", verso: "La que nadie leyó" },
  { id: 23, nombre: "El Rollback", emoji: "⏪", verso: "¡Vámonos pa' trás!" },
];

export const CARD_BG = ["#F6D5DF", "#FBE6B3", "#CDEADB", "#D4DDF4", "#F8D8C3", "#E6DDF3"];
