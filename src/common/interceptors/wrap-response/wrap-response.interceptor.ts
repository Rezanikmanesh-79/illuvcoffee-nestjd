import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import { Observable } from 'rxjs';
import { tap ,map} from 'rxjs/operators'
// An Interceptor is like middleware on steroids.
// It can execute logic before and after the Controller handler.
// Common use cases include logging, response transformation, caching, and measuring execution time.

@Injectable()
export class WrapResponseInterceptor implements NestInterceptor {
  // Observable is an RxJS type used to represent an asynchronous stream of data.
// It can emit multiple values over time and supports operators like map(), filter(), and tap().
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // console.log('Before...')
    // Executes the Controller handler and returns its result as an Observable.
    // Without calling it, the route handler will not be executed.
    // this approach allowing us to apply our logic befor and after execution final route handler
    // return next.handle();
    
    // return next.handle().pipe(tap(data=>console.log("After... " ,data)))

    // new we create our data wrapper
      return next.handle().pipe(map((data) => ({ data })),
);  }
}