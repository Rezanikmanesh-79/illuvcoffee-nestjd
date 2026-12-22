import { IsString } from "class-validator";

/**
 * DTO (Data Transfer Object):
 * A design pattern used to define the structure of data
 * transferred between different parts of an application
 * or across network boundaries (e.g., HTTP requests/responses).
 *
 * In NestJS, DTOs define the shape of incoming and outgoing data.
 *
 * DTOs can use class-validator decorators to validate incoming data
 * and ensure that it meets the required constraints.
 *
 * DTOs should contain data definitions and validation rules,
 * not business logic.
 */

export class CreateCoffeeDto {
    @IsString()
    readonly name:string;
    @IsString()
    readonly brand:string;
    @IsString({each:true}) 
    readonly flavors:string[];
}

