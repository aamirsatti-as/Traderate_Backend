import { Options } from '@mikro-orm/mongodb';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import dotenv from 'dotenv';
dotenv.config();

const config: Options = {
  clientUrl: process.env.MONGO_URI || 'mongodb://localhost:27017',  // your connection URI
  dbName: process.env.DB_NAME,  // DB name (optional if included in URI)
  
  entities: ['./dist/entities/**/*.js'],
  entitiesTs: ['./src/models/**/*.ts'],
  
  metadataProvider: TsMorphMetadataProvider,

  migrations: {
    path: './dist/migrations',
    pathTs: './src/migrations',
    glob: '!(*.d).{js,ts}',
  },

  debug: process.env.NODE_ENV !== 'production',

  // MongoDB specific options:
  driverOptions: {
    // any MongoDB native driver options, e.g. SSL, replica sets, etc.
  },
  
  schemaGenerator: {
    disableForeignKeys: true,  // MongoDB doesn’t support foreign keys
    createForeignKeyConstraints: false,
  }
};

export default config;

// import { Options } from '@mikro-orm/postgresql';
// import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
// import dotenv from 'dotenv';
// dotenv.config()
// const config: Options = {
//   // Database connection
//   dbName: process.env.DB_NAME,
//   user: process.env.DB_USERNAME,
//   password: process.env.DB_PASSWORD,
//   host: process.env.DB_HOST,
//   port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : undefined,

  
//   // Entity paths
//   entities: ['./dist/entities/**/*.js'],
//   entitiesTs: ['./src/models/**/*.ts'],
  
//   // Metadata provider for TypeScript
//   metadataProvider: TsMorphMetadataProvider,
  
//   // Migrations
//   migrations: {
//     path: './dist/migrations',
//     pathTs: './src/migrations',
//     glob: '!(*.d).{js,ts}',
//   },
  
//   // Debug mode
// //   debug: process.env.NODE_ENV !== 'production',
//   driverOptions: {
//     connection: { ssl: false }
//   },
//   pool: {
//     min: 2,
//     max: 10,
//   },
//     schemaGenerator: {
//     disableForeignKeys: false,
//     createForeignKeyConstraints: true,
//   }
// };

// export default config;