import { Router, Response } from 'express';
import { pool } from '../server';
import { authenticateToken, isAdmin, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// All routes require admin authentication
router.use(authenticateToken);
router.use(isAdmin);

// Get dashboard statistics
router.get('/stats', async (req: AuthRequest, res: Response) => {
  try {
    const totalCars = await pool.query('SELECT COUNT(*) FROM cars');
    const availableCars = await pool.query(
      "SELECT COUNT(*) FROM cars WHERE status = 'available'"
    );
    const totalBookings = await pool.query('SELECT COUNT(*) FROM bookings');
    const activeBookings = await pool.query(
      "SELECT COUNT(*) FROM bookings WHERE status IN ('pending', 'confirmed')"
    );
    const totalRevenue = await pool.query(
      "SELECT SUM(total_price) FROM bookings WHERE status = 'completed'"
    );
    const totalUsers = await pool.query(
      "SELECT COUNT(*) FROM users WHERE role = 'customer'"
    );

    res.json({
      totalCars: parseInt(totalCars.rows[0].count),
      availableCars: parseInt(availableCars.rows[0].count),
      totalBookings: parseInt(totalBookings.rows[0].count),
      activeBookings: parseInt(activeBookings.rows[0].count),
      totalRevenue: parseFloat(totalRevenue.rows[0].sum || 0),
      totalUsers: parseInt(totalUsers.rows[0].count),
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Server error fetching statistics' });
  }
});

// Get all bookings (admin view)
router.get('/bookings', async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.query;

    let query = `
      SELECT b.*, c.name as car_name, c.year, c.make, c.model, c.image_url,
             u.email, u.first_name, u.last_name, u.phone
      FROM bookings b 
      JOIN cars c ON b.car_id = c.id 
      JOIN users u ON b.user_id = u.id
    `;

    const params: any[] = [];
    
    if (status) {
      query += ' WHERE b.status = $1';
      params.push(status);
    }

    query += ' ORDER BY b.created_at DESC';

    const result = await pool.query(query, params);

    res.json({
      bookings: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ error: 'Server error fetching bookings' });
  }
});

// Update booking status
router.patch('/bookings/:id/status', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = await pool.query(
      `UPDATE bookings 
       SET status = $1, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $2 
       RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({
      message: 'Booking status updated successfully',
      booking: result.rows[0],
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Server error updating booking status' });
  }
});

// Get all users
router.get('/users', async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT id, email, first_name, last_name, phone, role, created_at 
       FROM users 
       ORDER BY created_at DESC`
    );

    res.json({
      users: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Server error fetching users' });
  }
});

// Get recent activity
router.get('/recent-activity', async (req: AuthRequest, res: Response) => {
  try {
    const recentBookings = await pool.query(
      `SELECT b.*, c.name as car_name, u.email, u.first_name, u.last_name
       FROM bookings b
       JOIN cars c ON b.car_id = c.id
       JOIN users u ON b.user_id = u.id
       ORDER BY b.created_at DESC
       LIMIT 10`
    );

    res.json({
      recentBookings: recentBookings.rows,
    });
  } catch (error) {
    console.error('Get recent activity error:', error);
    res.status(500).json({ error: 'Server error fetching recent activity' });
  }
});

export default router;
