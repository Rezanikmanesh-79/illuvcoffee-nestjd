import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';
import { isConstructor } from '@nestjs/common/internal';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../../decorators/public.decorator.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  // Reflector job is to read meta data 
    constructor(private readonly reflector:Reflector,

    private readonly configService : ConfigService
    ) {}

  // it's check the request should be prosed or not 
  // this can be syn or asyn
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // Returns the handler method (the route method) currently being executed.
   const isPublic = this.reflector.get(IS_PUBLIC_KEY, context.getHandler());
   const request = context.switchToHttp().getRequest<Request>();
   const authHeader = request.header('Authorization');
    if (isPublic) return true;  
    // if this be true every request will be passed
    // if this be false every request will be denied
    // return false;
    return authHeader === this.configService.get('API_KEY');
  }
}
  