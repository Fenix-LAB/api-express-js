import { graphql, buildSchema } from 'graphql';
import { Application } from 'express';
import { resolvers } from './resolvers';
import { typeDefs } from './schema';

export async function setupGraphQL(app: Application) {
  const schema = buildSchema(typeDefs);

  app.post('/graphql', async (req, res) => {
    const { query, variables, operationName } = req.body;

    try {
      const result = await graphql({
        schema,
        source: query,
        rootValue: resolvers,
        variableValues: variables,
        operationName,
      });

      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.get('/graphql', (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>GraphQL Playground</title>
          <style>
            body { margin: 0; font-family: Arial, sans-serif; }
            .container { padding: 20px; max-width: 800px; margin: 0 auto; }
            h1 { color: #e10098; }
            pre { background: #f4f4f4; padding: 15px; border-radius: 5px; }
            code { color: #e10098; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>GraphQL API</h1>
            <p>POST your GraphQL queries to <code>/graphql</code></p>
            <h2>Example Query:</h2>
            <pre><code>{
  users {
    id
    name
  }
}</code></pre>
            <h2>Example Mutation:</h2>
            <pre><code>mutation {
  createUser(name: "John Doe") {
    id
    name
  }
}</code></pre>
            <p>Use a GraphQL client like <a href="https://www.postman.com/" target="_blank">Postman</a> or <a href="https://insomnia.rest/" target="_blank">Insomnia</a> to test the API.</p>
          </div>
        </body>
      </html>
    `);
  });

  console.log('GraphQL server ready at http://localhost:8080/graphql');
}
