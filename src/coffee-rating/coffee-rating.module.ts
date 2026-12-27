import { Module } from '@nestjs/common';
import { CoffeeRatingService } from './coffee-rating.service.js';
import { CoffeesModule } from '../coffees/coffees.module.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  imports:[DatabaseModule.register({
  type: 'postgres',
  host: 'localhost',
  port: 9999,
  username: 'postgres',
  password: 'password',
  database: 'mydatabase',
}),CoffeesModule],
  providers: [CoffeeRatingService]
})
export class CoffeeRatingModule {}
