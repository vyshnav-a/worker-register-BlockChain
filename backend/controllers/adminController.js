import User from "../model/userModel.js";
import Worker from "../model/worker.js";
import Booking from "../model/booking.js";

export const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalWorkers = await Worker.countDocuments();
        const totalBookings = await Booking.countDocuments();

        // You could also add more specific stats if needed, like active bookings
        const activeBookings = await Booking.countDocuments({ status: "accepted" });

        return res.json({
            success: true,
            stats: {
                totalUsers,
                totalWorkers,
                totalBookings,
                activeBookings
            }
        });
    } catch (error) {
        console.error("Error fetching admin stats:", error);
        return res.status(500).json({
            success: false,
            message: "Server error while fetching statistics"
        });
    }
};
