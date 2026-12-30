import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ApiKeyGuard } from './gaurds/api-key/api-key.guard.js';
import { ConfigModule } from '@nestjs/config';

//and we remove   app.useGlobalGuards(new ApiKeyGuard); in main ts 
// we need this because our gourd use DI 
@Module({imports:[ConfigModule], providers: [{provide:APP_GUARD,useClass:ApiKeyGuard}]})
export class CommonModule {}
