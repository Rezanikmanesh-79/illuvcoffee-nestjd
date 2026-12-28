import { registerAs } from "@nestjs/config";

// this default registerAs ('coffees' you can access it just like this.configService.get('coffees');

export default registerAs ('coffees' , ()=>({
    foo:'bar',
}))