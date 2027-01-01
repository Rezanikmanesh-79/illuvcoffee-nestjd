import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    // at end it should be next like express  or left hanging
    console.time('Request-response time');
    console.log("hi from middleware")
    res.on('finish',()=>console.timeEnd('Request-response time'))
    next();
  }
}
