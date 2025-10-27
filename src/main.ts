// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
// import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);
//   const config = new DocumentBuilder().setTitle("Nuestra API")
//   .setDescription("Ejemplo de documentación de un REST API en Swagger")
//   .setVersion("1.0").build();
//   const doc = SwaggerModule.createDocument(app, config);
//   SwaggerModule.setup("docs", app, doc);
//   await app.listen(process.env.PORT ?? 3000);
// }
// bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // ===== CONFIGURACIÓN DE SEGURIDAD CRÍTICA =====
  
  // Cookie parser debe ir antes de otros middlewares
  app.use(cookieParser());

  // Configuración de Helmet con headers de seguridad
  app.use(
    helmet({
      // Content Security Policy - Previene XSS
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"], // Swagger requiere unsafe-inline temporalmente
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          imgSrc: ["'self'", "data:", "https:"],
          connectSrc: ["'self'"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          objectSrc: ["'none'"],
          upgradeInsecureRequests: [],
        },
      },
      // HSTS - Fuerza HTTPS y previene downgrade attacks
      hsts: {
        maxAge: 31536000, // 1 año
        includeSubDomains: true,
        preload: true,
      },
      // Previene clickjacking
      frameguard: { action: 'deny' },
      // Previene MIME-sniffing
      noSniff: true,
      // Filtro XSS básico (aunque CSP es más efectivo)
      xssFilter: true,
      // Oculta información del servidor
      hidePoweredBy: true,
    }),
  );

  // Headers adicionales de seguridad
  app.use((req, res, next) => {
    // Control de caché para endpoints sensibles
    if (req.path.includes('/api') || req.path.includes('/auth') || req.path.includes('/reports')) {
      res.setHeader('Cache-Control', 'private, no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    }
    
    // Eliminar headers que revelan información del servidor
    res.removeHeader('X-Powered-By');
    res.removeHeader('Server');
    
    next();
  });

  // Configurar límites de tamaño de solicitud
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ limit: '10mb', extended: true }));

  // Habilitar CORS para el frontend con configuración segura
  app.enableCors({
    origin: ['http://localhost:3001', 'http://127.0.0.1:3001', 'http://localhost:3002', 'http://127.0.0.1:3002'],
    credentials: true, // Permite cookies HttpOnly
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Set-Cookie'],
  });

  // Servir archivos estáticos
  app.useStaticAssets(join(__dirname, '..', 'public'), {
    prefix: '/public/',
  });

  // Validación global
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('oFRAUD API')
    .setDescription('API del sistema oFRAUD para reportes de fraudes')
    .setVersion('2.0')
    .addBearerAuth()
    .addTag('auth', 'Autenticación de usuarios')
    .addTag('users', 'Gestión de usuarios')
    .addTag('reports', 'Gestión de reportes')
    .addTag('help-requests', 'Solicitudes de ayuda')
    .addTag('files', 'Subida de archivos')
    .addTag('admin', 'Funciones administrativas')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  await app.listen(3000);
}
bootstrap();