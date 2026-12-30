import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { Response } from 'express';
// the main job of this is to manage exception 
// if Catch is null it's get everything but you can give it one or csl 
@Catch(HttpException)

// `extends` in <T extends HttpException> does not mean class inheritance.
// It defines a generic constraint, meaning T must be HttpException or one of its subclasses.
export class HttpExeptionFilter<T extends HttpException> implements ExceptionFilter {
  catch(exception: T, host: ArgumentsHost) {
    // Switches the execution context to HTTP context, allowing access to HTTP-specific objects such as Request and Response.
    const ctx = host.switchToHttp();

    const response=ctx.getResponse<Response>();
    
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse(); 
    const error = 
      typeof exceptionResponse  === 'string'
        ?{message : exceptionResponse}
        :(exceptionResponse as object)
    
    // now we create our response 
    response.status(status).json({
      ...error,

      // we add time stamp
      timestamp:new Date().toISOString(),
    });
  }
}
