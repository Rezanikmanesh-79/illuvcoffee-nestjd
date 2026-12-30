
import { HttpException, Module, ValidationPipe } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import Joi from 'joi';
import { HttpExeptionFilter } from './common/filters/http-exeption/http-exeption.filter.js';


import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CoffeesModule } from './coffees/coffees.module.js';
import { CoffeeRatingModule } from './coffee-rating/coffee-rating.module.js';
import { DatabaseModule } from './database/database.module.js';
import appConfig from './config/app.config.js';
import { APP_FILTER, APP_GUARD, APP_PIPE} from '@nestjs/core';
import { ApiKeyGuard } from './common/gaurds/api-key/api-key.guard.js';
import { CommonModule } from './common/common.module.js';

export const { ObserveModule, ObserveInstrument } =
  createObserveModule();

// you may ask wtf is just type validator like zod 
// it's used to validate environment variables at runtime to ensure they meet the expected types and constraints
  @Module({
  imports: [
    ConfigModule.forRoot({
      load:[appConfig]
      // validationSchema: Joi.object({
      //   DB_HOST: Joi.string().required(),
      //   DB_PORT: Joi.number().default(5432),
      // }),
    }),

    CoffeesModule,

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: process.env.DB_AUTO_LOAD_ENTITIES === 'true',
      synchronize: process.env.DB_SYNCHRONIZE === 'true',
    }),

    CoffeeRatingModule,
    DatabaseModule,
    CommonModule,
  ],
  controllers: [AppController],
  providers: [
    AppService, 

  //     {
  //     // this is special token form nestjs/core providing ValidationPipe on this manner and this apply globally
  //     provide:APP_PIPE,
  //     useClass:ValidationPipe
  //     }

    ],
})
export class AppModule {}
