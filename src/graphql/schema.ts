export const typeDefs = `
  type User {
    id: Int!
    name: String!
  }

  type Query {
    users: [User!]!
    user(id: Int!): User
  }

  type Mutation {
    createUser(name: String!): User!
    updateUser(id: Int!, name: String!): User!
    deleteUser(id: Int!): User!
  }

  schema {
    query: Query
    mutation: Mutation
  }
`;
