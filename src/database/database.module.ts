
import { DynamicModule, Module } from '@nestjs/common';
import { DataSource, DataSourceOptions } from 'typeorm';

@Module({})
export class DatabaseModule {
  // The static register() method allows us to configure this module
  // whenever another module imports it, without creating an instance manually.
  // It receives database options and returns a DynamicModule.
  static register(option: DataSourceOptions): DynamicModule {
    return {
      // Specifies which module these dynamic configurations belong to.
      module: DatabaseModule,

      providers: [
        {
          // Defines a custom injection token that other providers
          // can use to access the database DataSource instance.
          provide: 'CONNECTION',

          // Creates a new TypeORM DataSource using the provided options
          // and registers it as the value associated with the CONNECTION token.
          // NestJS can then inject this instance wherever the token is requested.
          useValue: new DataSource(option),
        },
      ],
    };
  }
}
