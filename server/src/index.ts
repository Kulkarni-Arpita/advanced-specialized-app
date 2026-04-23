import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";

const app = express();

app.use(cors());
app.use(bodyParser.json());

const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String!
    price: Float!
  }

  type Query {
    products: [Product]
  }
`;

const resolvers = {
  Query: {
    products: () => [
      { id: "1", name: "Laptop", price: 50000 },
      { id: "2", name: "Phone", price: 20000 }
    ]
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers
});

async function startServer() {
  await server.start();

  app.use("/graphql", expressMiddleware(server));

  app.listen(5000, () => {
    console.log(" Server running at http://localhost:5000/graphql");
  });
}

startServer();
