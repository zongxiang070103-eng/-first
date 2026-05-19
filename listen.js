const { ethers } = require("ethers");
const RPC_URL = "https://eth-mainnet.g.alchemy.com/v2/Jf0oeHsHA-HqA5kKegexI";

const provider = new ethers.JsonRpcProvider(RPC_URL);
provider.on("block", (blockNumber) => {
    console.log("新区块:", blockNumber);
});
console.log("开始监听新区块...");