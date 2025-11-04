import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require("@openzeppelin/hardhat-upgrades");
const config: HardhatUserConfig = {
  solidity: "0.8.27",
  defaultNetwork: "hardhat",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      accounts: [
        "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
      ],
    },
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: [
        `0x083e8b9e58aeafe6b5b25fafebf83e89bf8914ec0d8c0e25e1c717c3396d92b9`,
      ],
    },
  },
};

export default config;
