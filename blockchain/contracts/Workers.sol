// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title WorkerRegistry
 * @dev Stores worker information on-chain. Refactored to avoid stack too deep errors.
 */
contract WorkerRegistry {
    // Enumerations
    enum Gender { Male, Female, Other }
    enum ClearanceStatus { Pending, Completed }

    // Location sub‑structure
    struct Location {
        string name;
        string latitude;
        string longitude;
    }

    // Main worker structure
    struct Worker {
        uint256 id;                     // Corresponds to MongoDB ObjectId (hashed to uint256)
        string name;
        string jobTitle;
        string skill;
        string email;
        string phone;
        string image;                  // URL or IPFS hash
        Gender gender;
        string aadhaarNumber;          // Unique identifier
        string permanentAddress;
        string temporaryAddress;
        string clearanceCertificate;   // URL or IPFS hash
        ClearanceStatus clearanceStatus;
        Location location;
        uint256 hourlyRate;
        bool available;
        uint256 ratingCount;
        uint256 avgRating;
        string experience;
        uint256 createdAt;              // Unix timestamp
        uint256 updatedAt;              // Unix timestamp
    }

    // Input struct to avoid stack too deep
    struct WorkerInput {
        string name;
        string jobTitle;
        string skill;
        string email;
        string phone;
        string image;
        uint8 gender;
        string aadhaarNumber;
        string permanentAddress;
        string temporaryAddress;
        string clearanceCertificate;
        uint8 clearanceStatus;
        string locationName;
        string latitude;
        string longitude;
        uint256 hourlyRate;
        bool available;
        string experience;
    }

    // Mapping from worker id to struct
    mapping(uint256 => Worker) private workers;

    // Events for off‑chain indexing / UI updates
    event WorkerCreated(uint256 indexed id);
    event WorkerUpdated(uint256 indexed id);
    event AvailabilityChanged(uint256 indexed id, bool newStatus);

    uint256[] private workerIds; // add this to your contract

    /**
     * @dev Create a new worker record.
     */
    function createWorker(uint256 _id, WorkerInput memory input) external {
        require(workers[_id].id == 0, "Worker already exists");

        workers[_id] = Worker({
            id: _id,
            name: input.name,
            jobTitle: input.jobTitle,
            skill: input.skill,
            email: input.email,
            phone: input.phone,
            image: input.image,
            gender: Gender(input.gender),
            aadhaarNumber: input.aadhaarNumber,
            permanentAddress: input.permanentAddress,
            temporaryAddress: input.temporaryAddress,
            clearanceCertificate: input.clearanceCertificate,
            clearanceStatus: ClearanceStatus(input.clearanceStatus),
            location: Location({
                name: input.locationName,
                latitude: input.latitude,
                longitude: input.longitude
            }),
            hourlyRate: input.hourlyRate,
            available: input.available,
            ratingCount: 0,
            avgRating: 0,
            experience: input.experience,
            createdAt: block.timestamp,
            updatedAt: block.timestamp
        });

        workerIds.push(_id);

        emit WorkerCreated(_id);
    }



    /**
     * @dev Update mutable fields of an existing worker.
     */
    function updateWorker(uint256 _id, WorkerInput memory input) external {
        Worker storage w = workers[_id];
        require(w.id != 0, "Worker does not exist");

        w.name = input.name;
        w.jobTitle = input.jobTitle;
        w.skill = input.skill;
        w.email = input.email;
        w.phone = input.phone;
        w.image = input.image;
        w.gender = Gender(input.gender);
        w.permanentAddress = input.permanentAddress;
        w.temporaryAddress = input.temporaryAddress;
        w.clearanceCertificate = input.clearanceCertificate;
        w.clearanceStatus = ClearanceStatus(input.clearanceStatus);
        w.location = Location({
            name: input.locationName,
            latitude: input.latitude,
            longitude: input.longitude
        });
        w.hourlyRate = input.hourlyRate;
        w.available = input.available;
        w.experience = input.experience;
        w.updatedAt = block.timestamp;

        emit WorkerUpdated(_id);
    }

    /**
     * @dev Toggle availability of a worker.
     */
    function setAvailability(uint256 _id, bool _available) external {
        Worker storage w = workers[_id];
        require(w.id != 0, "Worker does not exist");

        w.available = _available;
        w.updatedAt = block.timestamp;

        emit AvailabilityChanged(_id, _available);
    }

    /**
     * @dev Retrieve a worker's data (read‑only).
     */
    function getWorker(uint256 _id) external view returns (Worker memory) {
        require(workers[_id].id != 0, "Worker does not exist");
        return workers[_id];
    }

        function getAllWorkerIds() external view returns (uint256[] memory) {
        return workerIds;
    }
}


