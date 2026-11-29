import { Injectable } from "@nestjs/common";
import { flagsConfig } from "./flags.config";

@Injectable()
export class FeatureFlagService {
  // TODO : reprendre bucket() et isEnabled() du jour 1, en lisant flagsConfig
  isEnabled(name: string, userId?: string): boolean {
    void flagsConfig;
    throw new Error("TODO");
  }

  /** État de tous les flags pour un utilisateur : { nouvelle_timeline: true, export_pdf: false, ... } */
  all(userId?: string): Record<string, boolean> {
    // TODO
    throw new Error("TODO");
  }
}
