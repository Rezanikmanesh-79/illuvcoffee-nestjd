import { Module } from '@nestjs/common';
import { CoffeesController } from './coffees.controller.js';
import { CoffeesService } from './coffees.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coffee } from './entities/coffee.entity/coffee.entity.js';
import { Flavor } from './entities/flavor.entity/flavor.entity.js';
import { EventEntity } from '../events/entities/event.entity/event.entity.js';


@Module({
    imports:[TypeOrmModule.forFeature([Coffee,Flavor,EventEntity])], 
    controllers:[CoffeesController],
    providers:[CoffeesService],
    // Export CoffeesService so it can be imported and injected into other modules,
    // such as CoffeeRatingModule. This allows NestJS modules to share its functionality
    // through dependency injection while maintaining module encapsulation.
    exports: [CoffeesService],

})
export class CoffeesModule {}
