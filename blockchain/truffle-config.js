require('dotenv').config();

module.exports = {
  compilers: {
    solc: {
      version: "0.8.0",
      settings: { optimizer: { enabled: true, runs: 200 } },
    },
  },

  networks: {
    development: {
      host: process.env.GANACHE_HOST || "127.0.0.1",
      port: process.env.GANACHE_PORT || 7545,
      network_id: "*", // Match any network id
    },
  },

  mocha: {
    timeout: 100000,
  },
};
