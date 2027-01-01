import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
    SetMetadata,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';

import { CoffeesService } from './coffees.service.js';
import type { Coffee } from './entities/coffee.entity/coffee.entity.js';
import { CreateCoffeeDto } from './dto/create-coffee.dto/create-coffee.dto.js';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto/pagination-query.dto.js';
import { Public } from '../common/decorators/public.decorator.js';
import { ParseIntPipe } from '../common/pipes/parse-int/parse-int.pipe.js';


// with this UsePipes we apply our validation on this controller
// it's uses dto's for validation
// you can also send class incense `new ValidationPipe()`
// note try use classes instead of incense because of efficiency
// @UsePipes(ValidationPipe)
@Controller('coffees')
export class CoffeesController {

    constructor(
        private readonly coffeesService: CoffeesService,
    ) {}
    // this how you can apply it to one method
    // @UsePipes(ValidationPipe)
    
    // that's how we tell nestjs is public and it doesn't need authentication
    //@SetMetadata('isPublic' ,true)
    
    // but the beast way is you make your own decorator
    @Public()
    @Get()
    findAll(@Query() paginationQuery: PaginationQueryDto,) 
    {
        const { limit, offset } = paginationQuery;
        return this.coffeesService.findAll(paginationQuery);
    }

    @Get(':id')
    // cuz of transform : true main.ts
    //this is our custom pipe
    findOne(@Param('id',ParseIntPipe) id: number) {
        return this.coffeesService.findOne(''+id);
    }

    @Post()
    create(@Body() createCoffeeDto:CreateCoffeeDto) {
        return this.coffeesService.create(createCoffeeDto);
    }

    @Patch(':id')
    update(
        @Param('id') id: number,

        // this only available to  Pipes param base 
        @Body(ValidationPipe) updateCoffeeDto: UpdateCoffeeDto,
    ) {
        return this.coffeesService.update(''+id, updateCoffeeDto);
    }

    @Delete(':id')
    remove(@Param('id') id: number) {
        return this.coffeesService.remove(''+id);
    }
}