import { MiddlewareConsumer, Module, 
    //NestMiddleware,
    NestModule, 
    RequestMethod} from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ApiKeyGuard } from './gaurds/api-key/api-key.guard.js';
import { ConfigModule } from '@nestjs/config';
import e from 'express';
import { LoggingMiddleware } from './middleware/logging/logging.middleware.js';
import { request } from 'http';

// and we remove   app.useGlobalGuards(new ApiKeyGuard); in main ts 
// we need this because our gourd use DI 
@Module({imports:[ConfigModule,
    // CommonModuModule
    ], 
    providers: [{provide:APP_GUARD,useClass:ApiKeyGuard}]
})
// export class CommonModule {}
// implements ensures that CommonModule satisfies the NestModule interface contract.
export class CommonModule  implements 
    //NestMiddleware
    NestModule{
// Configure and register middleware for this module.
    configure(consumer:MiddlewareConsumer): void{
        consumer.apply(LoggingMiddleware).forRoutes('*');
        //consumer.apply(LoggingMiddleware).exclude('coffees').forRoutes('*');
        // consumer.apply(LoggingMiddleware).forRoutes('coffees');
        // consumer.apply(LoggingMiddleware).forRoutes({path: 'coffees',method:RequestMethod.GET});

    }
}
