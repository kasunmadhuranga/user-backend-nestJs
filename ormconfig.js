module.exports = {
  type: 'postgres',
  host: process.env.PG_HOST || 'localhost',
  port: parseInt(process.env.PG_PORT) || 5432,
  username: process.env.PG_USER || 'kasunmadhuranga',
  password: process.env.PG_PASSWORD || '',
  database: process.env.PG_DATABASE || 'MyDatabase',
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/migrations/*.ts'],
  cli: {
    migrationsDir: 'src/migrations',
  },
};