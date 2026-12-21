import { Body, Controller,Get, Param, Post } from '@nestjs/common';
import { get } from 'http';

@Controller('coffees')
export class CoffeesController {
    @Get('flavors')
    findAll(){
        return 'this action return all coffees';
    }
    @Get(':id')
    findOne(@Param('id') id:string){
        return `this action return #${id} coffee`;
    }
    @Post()
    create(@Body() body:{"name":string}){
        return Body;
    }
}
