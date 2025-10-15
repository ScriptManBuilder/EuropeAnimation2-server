import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Получаем разрешенные origins из переменных окружения
  const allowedOrigins = process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',')
    : [ 
        'https://animation-ecourses.com',
        'https://www.animation-ecourses.com',
        'http://animation-ecourses.com',
        'http://www.animation-ecourses.com',
        'https://api.animation-ecourses.com',
        'https://animation-ecourses.vercel.app',
        'https://animation-ecourses.netlify.app',
        'https://animation-ecourses.onrender.com',
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3008',
      ]; // fallback для разработки

  // Настройка CORS
  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type', 
      'Authorization', 
      'X-Requested-With',
      'Accept',
      'Origin'
    ],
    credentials: true,
  });
  
  const port = process.env.PORT || 3008;
  await app.listen(port);
  
  console.log(`🚀 Animation eCourses Backend запущен на порту ${port}`);
  console.log(`🌐 CORS разрешен для: ${allowedOrigins.join(', ')}`);
  console.log(`📊 База данных: PostgreSQL (Production)`);
}
bootstrap();
