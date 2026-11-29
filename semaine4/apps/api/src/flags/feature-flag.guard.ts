import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";

// TODO : injecter Reflector et FeatureFlagService ;
// lire le nom du flag posé par @RequireFlag (sur la méthode ou la classe) ;
// pas de flag requis -> true ; flag éteint -> lever NotFoundException (404 : la route « n'existe pas ») ;
// l'identifiant utilisateur peut venir de l'en-tête x-user-id.
@Injectable()
export class FeatureFlagGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    void context;
    return true;
  }
}
