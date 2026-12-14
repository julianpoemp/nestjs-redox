import { Module } from '@nestjs/common';

import { ServeStaticModule } from '@nestjs/serve-static';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

const currentDir = dirname(fileURLToPath(import.meta.url));

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(currentDir, 'assets'),
      serveRoot: '/api/assets',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
