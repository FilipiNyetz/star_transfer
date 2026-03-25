# Usa a imagem super leve do Nginx
FROM nginx:alpine

# Copia a pasta out para dentro do servidor web
COPY ./dist /usr/share/nginx/html

# Libera a porta 80
EXPOSE 80

# Inicia o Nginx
CMD ["nginx", "-g", "daemon off;"]