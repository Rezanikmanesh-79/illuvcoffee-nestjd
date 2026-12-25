
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CoffeesController } from './coffees/coffees.controller.js';
import { CoffeesService } from './coffees/coffees.service.js';
import { CoffeesModule } from './coffees/coffees.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

export const { ObserveModule, ObserveInstrument } =
  createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'illuvcoffee',
    }),
    CoffeesModule,
    TypeOrmModule.forRoot({
      type:'postgres',
      host:'localhost',
      port:9999,
      username:'postgres',
      password:'pass123',
      database:'illuvcoffee',
      autoLoadEntities:true,
      // desabil it in product
      synchronize:true

    })

  ],
  controllers: [
    AppController,
  ],
  providers: [
    AppService,
  ],
})
export class AppModule {}
