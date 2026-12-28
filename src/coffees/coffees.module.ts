import { Module ,Injectable } from '@nestjs/common';

import { CoffeesController } from './coffees.controller.js';
import { CoffeesService } from './coffees.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coffee } from './entities/coffee.entity/coffee.entity.js';
import { Flavor } from './entities/flavor.entity/flavor.entity.js';
import { EventEntity } from '../events/entities/event.entity/event.entity.js';
import { COFFEE_BRANDS } from './coffees.constans.js';
import { ConfigModule } from '@nestjs/config';
import coffeesConfig from './config/coffees.config.js';


// class MockCoffeesService{}

//class ConfigService {}
// class DevelopmentConfigService {}
// class ProductionConfigService {}

@Injectable()
export class CoffeeBrandFactory{
    create(){
        return ['buddy brew', 'nescafe']
    }
}


@Module({
    // We import ConfigModule here to access ConfigService
    // and use its configuration properties in this module.
    imports:[TypeOrmModule.forFeature([Coffee,Flavor,EventEntity]),
    ConfigModule.forFeature(coffeesConfig )], 
    controllers:[CoffeesController],
    providers:[CoffeesService,CoffeeBrandFactory,
      
        // {
        //     provide:ConfigService,
        //     useClass:process.env.NODE_ENV=== "development"? DevelopmentConfigService:ProductionConfigService
        // },


        // providers:[{ provide:MockCoffeesService,useValue:new MockCoffeesService }],
        // coffees.constans.ts
        // for better understanding check class CoffeesService constructor
        // {provide:'COFFEE_BRAND',useValue:['buddy brew', 'nescafe']}
        
        // useFactory allows us to dynamically create a provider by executing a factory function and returning its value.
        // {provide:COFFEE_BRANDS,useFactory:(brandsFactory:CoffeeBrandFactory)=>brandsFactory.create(),inject:[CoffeeBrandFactory]},

        // for getting from data base we use async
        {provide:COFFEE_BRANDS,useFactory:async ()=>['buddy brew', 'nescafe']},
    ],

    // buy default nestjs encapsulate there provider
    // Export CoffeesService so it can be imported and injected into other modules,
    // such as CoffeeRatingModule. This allows NestJS modules to share its functionality
    // through dependency injection while maintaining module encapsulation.
    
    exports: [CoffeesService,],

})
export class CoffeesModule {}
