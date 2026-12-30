import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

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
  }));
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
