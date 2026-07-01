FROM nginx:1.27-alpine

LABEL maintainer="Shivam Kumar"
LABEL project="Corporate Website"

COPY . /usr/share/nginx/html

EXPOSE 80

CMD ["nginx","-g","daemon off;"]