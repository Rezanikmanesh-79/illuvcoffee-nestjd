import { createParamDecorator,ExecutionContext } from "@nestjs/common";

export const Protocol = createParamDecorator(
    (defaultValue:string,ctx:ExecutionContext)=>{
    const request = ctx.switchToHttp().getResponse();
    return request.protocol;
    }
)