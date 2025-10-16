// import { defineConfig } from '@mikro-orm/mongodb';
// import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
// import dotenv from 'dotenv';

// dotenv.config();

// export default defineConfig({
//   clientUrl: process.env.MONGO_URI || 'mongodb://localhost:27017',
//   dbName: process.env.DB_NAME || 'traderate',

//   entities: ['./dist/entities'],
//   entitiesTs: ['./src/models'],

//   metadataProvider: TsMorphMetadataProvider,
//   debug: process.env.NODE_ENV !== 'production',

//   schemaGenerator: {
//     disableForeignKeys: true,
//     createForeignKeyConstraints: false,
//   },

//   migrations: {
//     path: './dist/migrations',
//     pathTs: './src/migrations',
//     glob: '!(*.d).{js,ts}',
//   },
// });

import { MongoDriver } from '@mikro-orm/mongodb'; 
import { Options } from '@mikro-orm/core';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import dotenv from 'dotenv';
dotenv.config();

const config: Options = {
  driver: MongoDriver,
  clientUrl: process.env.MONGO_URI || 'mongodb://localhost:27017', // Full URI (including DB name is fine)
  dbName: process.env.DB_NAME || 'traderate',  // Fallback if not in URI
  
  entities: ['./dist/entities'],  // Use directory, no glob for production JS
  entitiesTs: ['./src/models'], // Ensure your entity folder is correct

  metadataProvider: TsMorphMetadataProvider,

  migrations: {
    path: './dist/migrations',
    pathTs: './src/migrations',
    glob: '!(*.d).{js,ts}',
  },

  debug: process.env.NODE_ENV !== 'production',

  driverOptions: {
    // Add if needed, e.g., tls: true
  },

  schemaGenerator: {
    disableForeignKeys: true,
    createForeignKeyConstraints: false,
  }
};

export default config;

