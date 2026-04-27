export const coachMessages = {
  start: [
    "Contrat actif. T'as signé. Maintenant tu travailles.",
    "Clock running. Pas de négociation, pas d'excuse.",
    "Tu as déclaré cette tâche. Prouve que tu peux la tenir.",
    "Session commencée. La pénalité t'attend si tu fuis.",
  ],
  midSession: [
    "Tu es encore là ? Bien. Continue.",
    "La moitié du temps est passée. Où en es-tu vraiment ?",
    "Pas le moment de vérifier ton téléphone. Focus.",
    "Tu travailles ou tu fais semblant de travailler ?",
  ],
  warning: [
    "30 minutes restantes. Pas d'extension. Pas de négociation.",
    "Le temps passe. Ta pénalité aussi t'attend.",
    "Dernière ligne droite. Finish it.",
    "Tu peux encore livrer. Mais faut arrêter de lire ça et travailler.",
  ],
  cracking: [
    "Tu craques ? Normal. Fais 5 minutes. Juste 5 minutes.",
    "L'envie de fuir est le signal que tu es au bon endroit. Continue.",
    "Tout le monde craques à ce stade. Ceux qui restent gagnent.",
    "Ferme tout sauf ce sur quoi tu travailles. Maintenant.",
  ],
  success: [
    "Contrat honoré. Tu as livré. C'est tout ce qui compte.",
    "Session validée. Ton argent reste dans ta poche.",
    "Tu as tenu. C'est rare. C'est ce qui te différencie.",
    "Fait. Maintenant tu sais que tu peux.",
  ],
  failure: [
    "Tu n'as pas livré. Le contrat s'applique.",
    "Échec confirmé. La pénalité est activée. C'est ce que tu as signé.",
    "Tu as raté. Ce n'est pas la fin — mais il y a des conséquences.",
    "Contrat rompu. Pénalité appliquée. Tu peux revenir demain.",
  ],
  levelDown: [
    "Niveau perdu. Tu repars de plus bas. C'est mérité.",
    "Downgrade activé. Rebuild maintenant.",
  ]
}

export function getCoachMessage(type) {
  const msgs = coachMessages[type]
  return msgs[Math.floor(Math.random() * msgs.length)]
}
