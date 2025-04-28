# 1. Usa una imagen oficial de Node
FROM node:18

# 2. Crea un directorio dentro del contenedor
WORKDIR /app

# 3. Copia todo tu proyecto al contenedor
COPY . .

# 4. Instala las dependencias para ambas carpetas
RUN cd pagina && npm install
RUN cd intranet && npm install

# 5. Expone los puertos que usarás
EXPOSE 5173
EXPOSE 3000
EXPOSE 3001

# 6. Comando para iniciar los dos servidores
CMD sh -c "cd pagina && npm run dev & cd intranet && npm run dev"
