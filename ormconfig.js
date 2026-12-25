
module.exports = {
  type: 'postgres',
  host: 'localhost',
  port: 9999,
  username: 'postgres',
  password: 'pass123',
  database: 'illuvcoffee',
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/migrations/*.js'],

  cli: {
    migrationsDir: 'src/migrations',
  },
};
