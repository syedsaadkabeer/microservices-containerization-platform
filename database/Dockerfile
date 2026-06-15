FROM postgres:15-alpine

ENV POSTGRES_DB=devopsdb
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=postgres

COPY init.sql /docker-entrypoint-initdb.d/

EXPOSE 5432
