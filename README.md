## Cliente Gateway
El gateway es el punto de comunicación entre nuestros clientes y nuestros servicios.
Es el encargado de recibir las peticiones, enviarlas a los servicios
correspondientes y devolver la respuesta.


## Dev
1. Clonar el proyecto
2. Instalar dependencias
3. Crear el archivo `.env` basado en el archivo `.env.template`
4. Tener levantados los microservicios que se van a consumir
5. Levantar el proyecto con `npm run start:dev`


## Nats
1. Ejecutar en el sistema, levantar una sola ves si no se encuentra en docker:
```
docker run -d --name nats-server -p 4222:4222 -p 8222:8222 nats
```
2. Solo si no esta instalado ejecutar en el proyecto `npm i --save nats`
