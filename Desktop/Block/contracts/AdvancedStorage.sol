// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

// On importe les interfaces Chainlink (on ferait npm install @chainlink/contracts)
interface AggregatorV3Interface {
  function latestRoundData()
    external
    view
    returns (
      uint80 roundId,
      int256 answer,
      uint256 startedAt,
      uint256 updatedAt,
      uint80 answeredInRound
    );
}

contract AdvancedStorage {
    uint256 public value;
    string public ipfsMetadataHash; // Stocke le hash IPFS (ex: Qm...)
    
    // Adresse du Flux de prix ETH/USD sur Mainnet (exemple)
    AggregatorV3Interface internal priceFeed;

    constructor(address _priceFeed) {
        value = 100;
        priceFeed = AggregatorV3Interface(_priceFeed);
    }

    // --- LOGIQUE CHAINLINK ---
    /**
     * @dev Récupère le prix réel de l'ETH via l'Oracle Chainlink
     */
    function getLatestPrice() public view returns (int256) {
        (
            /* uint80 roundID */,
            int256 price,
            /* uint256 startedAt */,
            /* uint256 updatedAt */,
            /* uint80 answeredInRound */
        ) = priceFeed.latestRoundData();
        return price;
    }

    // --- LOGIQUE IPFS ---
    /**
     * @dev On stocke seulement le hash du fichier sur la blockchain.
     * Le fichier lui-même (image, JSON) reste sur le réseau décentralisé IPFS.
     */
    function setMetadata(string memory _hash) public {
        ipfsMetadataHash = _hash;
    }

    function setValue(uint256 _newValue) public {
        value = _newValue;
    }
}
