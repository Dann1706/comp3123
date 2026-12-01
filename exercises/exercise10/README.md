# COMP3123 - Exercise 10

## React Redux and JWT

This exercise demonstrates Redux state management in React and JSON Web Token (JWT) generation and verification in Node.js.

### Redux Concepts

- **State:** Stores the current counter value.
- **Store:** Holds the application state.
- **Reducer:** Updates the state based on an action.
- **Action:** Describes an operation such as increment, decrement or reset.
- **Dispatch:** Sends an action to the store.
- **Subscribe:** Listens for changes to the store.

### JWT Concepts

JWT is a token format commonly used for authentication and exchanging information between applications. A JWT consists of a header, payload and signature.

The JWT demonstration generates, decodes and verifies a sample token using the jsonwebtoken package.

### Installation

```bash
npm install
```

### Run React Redux Application

```bash
npm run dev
```

### Run JWT Demonstration

```bash
node jwt.cjs
```