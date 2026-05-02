import React, { useEffect, useState } from "react";
import api from "../../api";

const ViewPolice = ({ refreshTrigger }) => {
  const [policeList, setPoliceList] = useState([]);
  const [filteredPolice, setFilteredPolice] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [stationFilter, setStationFilter] = useState("");
  const [rankFilter, setRankFilter] = useState("");

  const fetchPolice = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/police"); // ✅ Adjust endpoint if needed
      setPoliceList(response.data);
      setFilteredPolice(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch police officers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolice();
  }, [refreshTrigger]);

  // 🧠 Handle search + filter logic
  useEffect(() => {
    let filtered = policeList;

    if (search.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.email.toLowerCase().includes(search.toLowerCase()) ||
        p.phone.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (stationFilter) {
      filtered = filtered.filter(
        (p) => p.station && p.station.toLowerCase() === stationFilter.toLowerCase()
      );
    }

    if (rankFilter) {
      filtered = filtered.filter(
        (p) => p.rank && p.rank.toLowerCase() === rankFilter.toLowerCase()
      );
    }

    setFilteredPolice(filtered);
  }, [search, stationFilter, rankFilter, policeList]);

  // 🧩 Unique station & rank options for filters
  const uniqueStations = [...new Set(policeList.map((p) => p.station).filter(Boolean))];
  const uniqueRanks = [...new Set(policeList.map((p) => p.rank).filter(Boolean))];

  if (loading) return <p>Loading police officers...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="view-police-table mt-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h3 className="fw-bold text-primary mb-3">👮 Registered Police Officers</h3>

        {/* 🔍 Search + Filters */}
        <div className="d-flex flex-wrap gap-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name, email, or phone"
            style={{ minWidth: "250px" }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select"
            value={stationFilter}
            onChange={(e) => setStationFilter(e.target.value)}
          >
            <option value="">All Stations</option>
            {uniqueStations.map((station) => (
              <option key={station} value={station}>
                {station}
              </option>
            ))}
          </select>

          <select
            className="form-select"
            value={rankFilter}
            onChange={(e) => setRankFilter(e.target.value)}
          >
            <option value="">All Ranks</option>
            {uniqueRanks.map((rank) => (
              <option key={rank} value={rank}>
                {rank}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredPolice.length === 0 ? (
        <p>No matching police officers found.</p>
      ) : (
        <div className="table-responsive shadow-sm rounded-3">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Station</th>
                <th>Rank</th>
              </tr>
            </thead>
            <tbody>
              {filteredPolice.map((p, i) => (
                <tr key={p.id || i}>
                  <td>{i + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.email}</td>
                  <td>{p.phone}</td>
                  <td>{p.station}</td>
                  <td>{p.rank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewPolice;
