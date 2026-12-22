import { PartialType } from "@nestjs/mapped-types";
import { CreateCoffeeDto } from "../create-coffee.dto/create-coffee.dto.js";

// PartialType copy all targe property as optional and behaver like this validator @IsString()
export class UpdateCoffeeDto extends PartialType(CreateCoffeeDto){}
