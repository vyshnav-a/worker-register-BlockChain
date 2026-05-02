const WorkerRegistry = artifacts.require("WorkerRegistry");

module.exports = function (deployer) {
  deployer.deploy(WorkerRegistry);
};
