// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DeadManSwitch
 * @notice Polygon testnet demo contract for Digital Legacy Manager.
 * @dev Privacy-first: this contract never holds private keys or seed phrases.
 *      It only tracks owner check-ins and emits handover events for nominees.
 *      For hackathon demo the web app can also simulate this flow without deploy.
 */
contract DeadManSwitch {
    address public owner;
    address public nominee;
    uint256 public inactivityThreshold; // seconds
    uint256 public lastCheckIn;
    bool public triggered;
    string public assetLabel; // metadata label only

    event CheckIn(address indexed owner, uint256 timestamp);
    event NomineeUpdated(address indexed nominee);
    event ThresholdUpdated(uint256 newThreshold);
    event SwitchTriggered(address indexed nominee, uint256 timestamp, string assetLabel);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    event ResetAfterHandover(address indexed owner, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(
        address nominee_,
        uint256 inactivityThresholdSeconds_,
        string memory assetLabel_
    ) {
        require(nominee_ != address(0), "Nominee required");
        require(inactivityThresholdSeconds_ > 0, "Threshold required");
        owner = msg.sender;
        nominee = nominee_;
        inactivityThreshold = inactivityThresholdSeconds_;
        assetLabel = assetLabel_;
        lastCheckIn = block.timestamp;
        triggered = false;
    }

    /// @notice Owner proves liveness and resets the inactivity timer.
    function checkIn() external onlyOwner {
        require(!triggered, "Already triggered");
        lastCheckIn = block.timestamp;
        emit CheckIn(msg.sender, lastCheckIn);
    }

    function updateNominee(address nominee_) external onlyOwner {
        require(nominee_ != address(0), "Invalid nominee");
        require(!triggered, "Already triggered");
        nominee = nominee_;
        emit NomineeUpdated(nominee_);
    }

    function updateThreshold(uint256 inactivityThresholdSeconds_) external onlyOwner {
        require(inactivityThresholdSeconds_ > 0, "Invalid threshold");
        require(!triggered, "Already triggered");
        inactivityThreshold = inactivityThresholdSeconds_;
        emit ThresholdUpdated(inactivityThresholdSeconds_);
    }

    function secondsSinceCheckIn() public view returns (uint256) {
        return block.timestamp - lastCheckIn;
    }

    function canTrigger() public view returns (bool) {
        return !triggered && secondsSinceCheckIn() >= inactivityThreshold;
    }

    /**
     * @notice Anyone may call once threshold is met (watchdog / nominee / keeper).
     *         Emits event for off-chain Legacy Manager to open handover workflow.
     *         Does NOT transfer crypto custody — instructions live off-chain.
     */
    function triggerSwitch() external {
        require(canTrigger(), "Threshold not reached");
        triggered = true;
        emit SwitchTriggered(nominee, block.timestamp, assetLabel);
    }

    /// @notice Owner can reset after resolving a false-positive demo trigger.
    function resetSwitch() external onlyOwner {
        require(triggered, "Not triggered");
        triggered = false;
        lastCheckIn = block.timestamp;
        emit ResetAfterHandover(msg.sender, lastCheckIn);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid owner");
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }
}
