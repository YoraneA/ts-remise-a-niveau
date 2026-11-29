// TODO : CanActivate : step("guard") puis return true
import {CanActivate, ExecutionContext} from "@nestjs/common";
import {Observable} from "rxjs";
import {step} from "./trace";

export class LogGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    step("guard");
    return true;
  }
};
