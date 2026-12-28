
import {
  Inject,
  Injectable,
  NotFoundException,
  Scope,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import type { ConfigType } from '@nestjs/config';import { Coffee } from './entities/coffee.entity/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,DataSource  } from 'typeorm';
import { Flavor } from './entities/flavor.entity/flavor.entity.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto/pagination-query.dto.js';
import { EventEntity } from '../events/entities/event.entity/event.entity.js';
import { COFFEE_BRANDS } from './coffees.constans.js';
import coffeesConfig from './config/coffees.config.js';
@Injectable()

export class CoffeesService {
  constructor(
    @InjectRepository(Coffee)
    private readonly coffeeRepository: Repository<Coffee>,

    @InjectRepository(Flavor)
    private readonly flavorRepository:Repository<Flavor>,

    private readonly connection :DataSource,

    private readonly configService: ConfigService,


    // this how we use custom string token in coffees.module.ts
    @Inject(COFFEE_BRANDS) coffeeBrand:string[],
    
    // this is why we use registerAs not just normal func
    // and this give us hole object
    @Inject(coffeesConfig.KEY)
    private readonly coffeesConfigoration: ConfigType <typeof coffeesConfig>,
  ) {
    // For sake of curiosity let use log 
    // console.log(coffeeBrand);
    // const databaseHost = this.configService.get('database.host');


    console.log(`###################################################`);
    // console.log(`Database Host: ${databaseHost}`);
    console.log(coffeesConfigoration)
  }


  async findAll(
    paginationQuery: PaginationQueryDto,
  ): Promise<Coffee[]> {
    const { limit, offset } = paginationQuery;

    return this.coffeeRepository.find({
      relations: {
        flavors: true,
      },
      skip: offset,
      take: limit,
    });
  }

  async findOne(id: string) {
    const coffee = await this.coffeeRepository.findOne({
      where: {
        id: +id,
      },
    });
    if (!coffee) {
      throw new NotFoundException(`Coffee #${id} not found`);
    }

    return coffee;
  }

async create(createCoffeeDto: CreateCoffeeDto): Promise<Coffee> {
  const flavors = await Promise.all(
    createCoffeeDto.flavors.map(name => this.preloadFlavorByName(name))
  );

  const coffee = this.coffeeRepository.create({
    ...createCoffeeDto,
    flavors,
  });

  return this.coffeeRepository.save(coffee);
}

  async update(id: string,updateCoffeeDto: UpdateCoffeeDto,): Promise<Coffee> {
    const flavors =updateCoffeeDto.flavors && await Promise.all(updateCoffeeDto.flavors.map(name => this.preloadFlavorByName(name))
  );
    const Coffee = await this.coffeeRepository.preload({
    id: +id,
    ...updateCoffeeDto,
    flavors
  })
    if (!Coffee){
      throw new NotFoundException (`Coffee #${id} not found`)
    }
    return this.coffeeRepository.save(Coffee);
  }

  async remove(id: string): Promise<Coffee> {
    const coffee = await this.coffeeRepository.findOne({
      where: { id: +id },
    });

    if (!coffee) {
      throw new NotFoundException(`Coffee #${id} not found`);
    }

    return this.coffeeRepository.remove(coffee);
  }

// Create a QueryRunner to manage a dedicated database connection.
// Connect to the database.
// Start a transaction to execute operations atomically.
// Commit if all operations succeed; otherwise, rollback.
// Always release the connection when finished.
  async recommendCoffee(coffee:Coffee){
    const queryRunner=this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      coffee.recommendation++;
      const recommendEvent= new EventEntity();
      recommendEvent.name = 'recommend_coffee';
      recommendEvent.type= 'coffee'
      recommendEvent.payload = {coffeeId:coffee.id}

      await queryRunner.manager.save(coffee);
      await queryRunner.manager.save(recommendEvent);

      await queryRunner.commitTransaction();
    }catch(err){
      await queryRunner.rollbackTransaction()
    }finally{
      await queryRunner.release()
    }
  }

  private async preloadFlavorByName(name:string):Promise<Flavor>{
    const existingFlavor = await this.flavorRepository.findOne({ where:{name } });
    if (existingFlavor){
      return existingFlavor;
    }
    return this.flavorRepository.create({ name });
  } 
  }
