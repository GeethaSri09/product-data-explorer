import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ CORS (allow frontend + deploy)
  app.enableCors({
    origin: true, // allow all origins (safe for assignment)
    credentials: true,
  });

  // ✅ IMPORTANT: use Render provided PORT
  const port = process.env.PORT || 3000;

  await app.listen(port);
  console.log(`🚀 Backend running on port ${port}`);
}
bootstrap();
