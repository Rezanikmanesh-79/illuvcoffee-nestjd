import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { HttpExeptionFilter } from './common/filters/http-exeption/http-exeption.filter.js';
import { ApiKeyGuard } from './common/gaurds/api-key/api-key.guard.js';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { WrapResponseInterceptor } from './common/interceptors/wrap-response/wrap-response.interceptor.js';
import { TimeoutInterceptor } from './common/interceptors/timeout/timeout.interceptor.js';
import { DocumentBuilder,SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  //this activate http Validation
  //global validation
  app.useGlobalPipes(new ValidationPipe({
    // Remove properties that are not defined in the DTO.
    whitelist:true,
    // Reject requests containing properties not defined in the DTO.
    forbidNonWhitelisted:true,
    // Automatically transform incoming payloads into DTO instances.
    transform:true,
    transformOptions: {
      enableImplicitConversion: true,
    }

    // this line build swagger

    }));

  // this how we write global Exeption handler
  app.useGlobalFilters(new HttpExeptionFilter);
  // gard  is used to deploy AAA concept 
  // app.useGlobalGuards(new ApiKeyGuard);
  // for use reflector 
  // const reflector = app.get(Reflector);
  // const configService = app.get(ConfigService);

  // app.useGlobalGuards(
  //   new ApiKeyGuard(reflector, configService),
  // );
// app.useGlobalInterceptors(new WrapResponseInterceptor());
app.useGlobalInterceptors(
  new WrapResponseInterceptor(), 
  new TimeoutInterceptor
)

const options = new DocumentBuilder()
  .setTitle('Iluvcoffee')
  .setDescription('Coffee API documentation')
  .setVersion('1.0')
  .build();

// Generate an OpenAPI document based on the application's routes, controllers, and DTOs.
 const document = SwaggerModule.createDocument(app, options);

 // Set up the Swagger UI at the '/api' route to explore and interact with the API documentation.
 SwaggerModule.setup('api', app, document);

await app.listen(process.env.PORT ?? 4000);
}
await bootstrap();
