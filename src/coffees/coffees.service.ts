
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Coffee } from './entities/entities.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto.js';

@Injectable()
export class CoffeesService {
  private coffees: Coffee[] = [
    {
      id: 1,
      name: 'Americano',
      brand: 'Starbucks',
      flavors: ['Vanilla', 'Caramel'],
    },
    {
      id: 2,
      name: 'Espresso',
      brand: 'Lavazza',
      flavors: ['Chocolate', 'Hazelnut'],
    },
    {
      id: 3,
      name: 'Latte',
      brand: 'Nescafe',
      flavors: ['Vanilla', 'Cinnamon'],
    },
  ];

  findAll(): Coffee[] {
    return this.coffees;
  }

  findOne(id: string): Coffee {
    const coffee = this.coffees.find(
      item => item.id === Number(id),
    );

    if (!coffee) {
      throw new NotFoundException(`Coffee #${id} not found`);
    }

    return coffee;
  }

  create(createCoffeeDto: CreateCoffeeDto): Coffee {
    const coffee: Coffee = {
      id: Math.max(0, ...this.coffees.map(item => item.id)) + 1,
      ...createCoffeeDto,
    };

    this.coffees.push(coffee);

    return coffee;
  }

  update(
    id: string,
    updateCoffeeDto: UpdateCoffeeDto,
  ): Coffee {
    const existingCoffee = this.findOne(id);

    Object.assign(existingCoffee, updateCoffeeDto);

    return existingCoffee;
  }

  remove(id: string): void {
    const existingCoffee = this.findIndex(id);

    this.coffees.splice(existingCoffee, 1);
  }

  private findIndex(id: string): number {
    const index = this.coffees.findIndex(
      item => item.id === Number(id),
    );

    if (index === -1) {
      throw new NotFoundException(`Coffee #${id} not found`);
    }

    return index;
  }
}
