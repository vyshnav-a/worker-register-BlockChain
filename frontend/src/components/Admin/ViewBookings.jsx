import React, { useEffect, useState } from "react";
import api from "../../api";

export default function ViewBookings({ refresh }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchBookings();
  }, [refresh]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get("/booking/all");
console.log(res.data);

      if (res.data.success) {
        setBookings(res.data.data);
      }
    } catch (err) {
      console.error("Error loading bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = bookings.filter((b) =>
    filter === "All" ? true : b.status === filter.toLowerCase()
  );

  if (loading) return <p>Loading bookings...</p>;

  return (
    <div className="table-responsive">
      <div className="d-flex justify-content-between mb-3">
        <h4>All Bookings</h4>
        <select
          className="form-select w-auto"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Pending</option>
          <option>Accepted</option>
          <option>Completed</option>
          <option>Cancelled</option>
          <option>Rejected</option>
        </select>
      </div>

      <table className="table table-bordered text-center">
        <thead className="table-dark">
          <tr>
            <th>User</th>
            <th>Worker</th>
            <th>Date</th>
            <th>Time</th>
            <th>Description</th>
            <th>Address</th>
            <th>Status</th>
            {/* <th>Total (₹)</th> */}
          </tr>
        </thead>

        <tbody>
          {filtered.map((b) => (
            <tr key={b._id}>
              <td>
                {b.user?.firstName} {b.user?.lastName}
                <br />
                <small>{b.user?.phone}</small>
              </td>

              <td>
                {b.worker?.name}
                <br />
                <small>{b.worker?.jobTitle}</small>
              </td>

              <td>{new Date(b.date).toLocaleDateString("en-IN")}</td>
              <td>{b.time}</td>

              <td>{b.workDescription}</td>
            <td>{b.address}</td>
              <td>
                <span className={`badge bg-${getStatusColor(b.status)}`}>
                  {b.status}
                </span>
              </td>

              {/* <td>{b.totalAmount}</td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function getStatusColor(status) {
  const map = {
    pending: "warning",
    accepted: "info",
    completed: "success",
    cancelled: "danger",
    rejected: "secondary",
  };
  return map[status] || "dark";
}
