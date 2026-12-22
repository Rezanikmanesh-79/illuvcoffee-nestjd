import { PartialType } from "@nestjs/mapped-types";
import { CreateCoffeeDto } from "../create-coffee.dto/create-coffee.dto.js";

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

// PartialType copy all targe property as optional and behaver like this validator @IsString()
export class UpdateCoffeeDto extends PartialType(CreateCoffeeDto){}
