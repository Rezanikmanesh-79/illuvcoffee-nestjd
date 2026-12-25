import { Module } from '@nestjs/common';
import { CoffeesController } from './coffees.controller.js';
import { CoffeesService } from './coffees.service.js';
import { Type } from 'class-transformer';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coffee } from './entities/coffee.entity/coffee.entity.js';
import { Flavor } from './entities/flavor.entity/flavor.entity.js';
import { EventEntity } from '../events/entities/event.entity/event.entity.js';


@Module({
    imports:[TypeOrmModule.forFeature([Coffee,Flavor,EventEntity])], 
    controllers:[CoffeesController],
    providers:[CoffeesService]})
export class CoffeesModule {}
