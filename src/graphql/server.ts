import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';
import { Application } from 'express';
import { resolvers } from './resolvers';
import { typeDefs } from './schema';

export function setupGraphQL(app: Application) {
  const schema = buildSchema(typeDefs);

  app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: resolvers,
    graphiql: true,
  }));
}
