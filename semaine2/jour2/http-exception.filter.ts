// TODO : ExceptionFilter avec @Catch(HttpException) : répondre { error, path }
import {ArgumentsHost, Catch, ExceptionFilter, HttpException} from "@nestjs/common";
import {Request, Response} from "express";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    res.status(exception.getStatus()).json({
      error: exception.message,
      path: req.url
    })
  }
}
