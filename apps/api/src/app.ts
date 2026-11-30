import 'reflect-metadata';
import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import cookie from '@fastify/cookie';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import { MikroORM, SqlEntityManager } from '@mikro-orm/postgresql';
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod';
import { ZodError } from 'zod';
import config from './mikro-orm.config.js';
import { swaggerOptions, swaggerUiOptions } from './config/swagger.config.js';
import { authRoutes } from './routes/auth/index.js';
import { transactionRoutes } from './routes/transactions/index.js';
import { usersRoutes } from './routes/users/index.js';
import { categoriesRoutes } from './routes/categories/index.js';
import { budgetRoutes } from './routes/budgets/index.js';

export const buildApp = async (orm?: MikroORM): Promise<FastifyInstance> => {
  const fastify = Fastify({
    logger: {
      transport: {
        target: "@fastify/one-line-logger",
      },
    },
  }).withTypeProvider<ZodTypeProvider>();

  fastify.setValidatorCompiler(validatorCompiler);
  fastify.setSerializerCompiler(serializerCompiler);
  
  // Plugins
  await fastify.register(cors, {
    origin: true,
    credentials: true
  });
  
  await fastify.register(jwt, {
    secret: process.env.JWT_SECRET || 'supersecret'
  });

  await fastify.register(cookie, {
    secret: 'cookie-secret',
    parseOptions: {}
  });

  // Swagger Documentation
  await fastify.register(fastifySwagger, swaggerOptions);
  await fastify.register(fastifySwaggerUi, swaggerUiOptions);

  fastify.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError || error.constructor.name === 'ZodError') {
      const zodErr = error as unknown as ZodError;
      return reply.status(400).send({
        message: 'Validation error',
        errors: zodErr.errors,
      });
    }
    if (error.validation) {
      const val = error.validation as unknown as { errors?: unknown };
      return reply.status(400).send({
        message: 'Validation error',
        errors: val.errors || error.validation,
      });
    }
    if (error.statusCode && error.statusCode >= 400 && error.statusCode < 500) {
      return reply.status(error.statusCode).send({ message: error.message });
    }
    if (error.name === 'NotFoundError') {
      return reply.status(404).send({ message: error.message });
    }
    fastify.log.error(error);
    reply.status(500).send({ message: 'Internal Server Error' });
  });

  // Database initialization
  const actualOrm = orm || await MikroORM.init(config);

  if (!orm && process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'test') {
    await actualOrm.schema.update();
  }

  const em = actualOrm.em.fork() as SqlEntityManager;

  // Register Routes
  await fastify.register(authRoutes, { em, prefix: '/auth' });
  await fastify.register(transactionRoutes, { em, prefix: '/transactions' });
  await fastify.register(usersRoutes, { em, prefix: '/users' });
  await fastify.register(categoriesRoutes, { em, prefix: '/categories' });

  await fastify.register(budgetRoutes, { em, prefix: '/budget' });

  return fastify;
};
