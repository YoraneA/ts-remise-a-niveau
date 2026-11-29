// TODO (jour 7) :
// - liste avec useQuery sur GET /api/tasks : états « Chargement... », « Erreur ... », « Aucune tâche » et liste ;
// - formulaire de création (champ « Titre », champ « Échéance » facultatif, bouton « Créer »),
//   validé avec CreateTaskSchema importé de @remise/shared avant tout envoi (afficher le message d'erreur) ;
// - bouton de changement de statut par tâche (useMutation sur PATCH /api/tasks/:id + invalidateQueries).
export function TasksScreen() {
  return <h2>Tâches : TODO</h2>;
}
