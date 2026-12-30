import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';

import { CoffeesService } from './coffees.service.js';
import type { Coffee } from './entities/coffee.entity/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto/pagination-query.dto.js';


// with this UsePipes we apply our validation on this controller
// it's uses dto's for validation
// you can also send class incense `new ValidationPipe()`
// note try use classes instead of incense because of efficiency
@UsePipes(ValidationPipe)
@Controller('coffees')
export class CoffeesController {

    constructor(
        private readonly coffeesService: CoffeesService,
    ) {}

    @Get()
    findAll(@Query() paginationQuery: PaginationQueryDto,) 
    {
        const { limit, offset } = paginationQuery;
        return this.coffeesService.findAll(paginationQuery);
    }

    @Get(':id')
    // cuz of transform : true main.ts
    findOne(@Param('id') id: number) {
        return this.coffeesService.findOne(''+id);
    }

    @Post()
    create(@Body() createCoffeeDto:CreateCoffeeDto) {
        return this.coffeesService.create(createCoffeeDto);
    }

    @Patch(':id')
    update(
        @Param('id') id: number,
        @Body() updateCoffeeDto: UpdateCoffeeDto,
    ) {
        return this.coffeesService.update(''+id, updateCoffeeDto);
    }

    @Delete(':id')
    remove(@Param('id') id: number) {
        return this.coffeesService.remove(''+id);
    }
}