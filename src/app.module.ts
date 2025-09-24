// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

// @Module({
//   imports: [],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}
import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',      // XAMPP corre en localhost
      port: 3306,             // puerto por defecto de MySQL en XAMPP
      username: 'root',       // usuario por defecto en XAMPP
      password: '',           // normalmente en XAMPP está vacío
      database: 'backen',     // tu base de datos
      autoLoadEntities: true,
      synchronize: false,     // no modificar tablas por ahora
    }),
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private dataSource: DataSource) {}

  async onModuleInit() {
    try {
      await this.dataSource.query('SELECT 1'); // prueba simple
      console.log('✅ Conexión exitosa a la base de datos MySQL: backen');
    } catch (error) {
      console.error('❌ Error al conectar con la base de datos:', error);
    }
  }
}
