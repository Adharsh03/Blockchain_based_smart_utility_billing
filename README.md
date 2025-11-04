## Project Setup

Follow these steps to set up and run the project locally:

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16.x or higher)
- [NPM](https://www.npmjs.com/)
- [Hardhat](https://hardhat.org/) (installed via NPM)
- A code editor (like [VSCode](https://code.visualstudio.com/))
- [Metamask](https://metamask.io/) or a similar Ethereum wallet for interacting with the blockchain

---

### 1. Clone the Repository

First, clone the repository to your local machine:

```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Install Dependencies

#### For the Blockchain (Hardhat)

Navigate to the `blockchain` folder and install the dependencies:

```bash
cd blockchain
npm install
```

#### For the Express Server

Navigate to the `server` folder and install the dependencies:

```bash
cd ../server
npm install
```

---

### 3. Compile and Deploy Smart Contracts

#### Compile Contracts

Inside the `blockchain` folder, compile the Solidity smart contracts:

```bash
npx hardhat compile
```

#### Deploy Contracts

You can deploy the contracts to a local Hardhat network or a testnet like Sepolia.

To deploy to a local Hardhat network:

1. Start the Hardhat network:
   ```bash
   npx hardhat node
   ```

2. In another terminal, run the deployment script:
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```


### 4. Set Up Environment Variables

In the `server` folder, create a `.env` file to store necessary environment variables:

```bash
BLOCKCHAIN_PROVIDER=<Your_Blockchain_RPC_URL>
TOKEN_CONTRACT_ADDRESS=<Deployed_HomeAutomation_Contract_Address>
PAYMENT_CONTRACT_ADDRESS=<Deployed_HomeAutomationPayment_Contract_Address>
```

---

### 5. Start the Express Server

Inside the `server` folder, start the Express.js server:

```bash
node server.js
```

The server will start running and expose API endpoints to interact with the smart contracts.

---

### 6. Interact with the Contracts

You can now interact with the deployed contracts using the provided scripts. For example:

```bash
node blockchain/scripts/interaction.js
```

This script interacts with the `HomeAutomation` and `HomeAutomationPayment` contracts to check balances, mint tokens, and pay for utilities.

---
