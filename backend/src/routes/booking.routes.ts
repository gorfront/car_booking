import { Router, Response } from 'express';
import { pool } from '../server';
import { authenticateToken, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Create booking
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const {
      car_id,
      start_date,
      end_date,
      pickup_location,
      dropoff_location,
      notes,
    } = req.body;
    const user_id = req.user?.userId;

    // Check if car is available
    const carResult = await pool.query(
      'SELECT * FROM cars WHERE id = $1 AND status = $2',
      [car_id, 'available']
    );

    if (carResult.rows.length === 0) {
      return res.status(400).json({ error: 'Car not available' });
    }

    const car = carResult.rows[0];

    // Check for overlapping bookings
    const overlapCheck = await pool.query(
      `SELECT * FROM bookings 
       WHERE car_id = $1 
       AND status IN ('pending', 'confirmed')
       AND (
         (start_date <= $2 AND end_date >= $2) OR
         (start_date <= $3 AND end_date >= $3) OR
         (start_date >= $2 AND end_date <= $3)
       )`,
      [car_id, start_date, end_date]
    );

    if (overlapCheck.rows.length > 0) {
      return res.status(400).json({ error: 'Car already booked for selected dates' });
    }

    // Calculate total days and price
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    const total_days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const total_price = total_days * parseFloat(car.price_per_day);

    // Create booking
    const result = await pool.query(
      `INSERT INTO bookings 
       (user_id, car_id, start_date, end_date, total_days, total_price, 
        pickup_location, dropoff_location, notes, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING *`,
      [
        user_id,
        car_id,
        start_date,
        end_date,
        total_days,
        total_price,
        pickup_location || 'Los Angeles',
        dropoff_location || 'Los Angeles',
        notes,
        'confirmed',
      ]
    );

    res.status(201).json({
      message: 'Booking created successfully',
      booking: result.rows[0],
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Server error creating booking' });
  }
});

// Get user's bookings
router.get('/my-bookings', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user_id = req.user?.userId;

    const result = await pool.query(
      `SELECT b.*, c.name as car_name, c.year, c.make, c.model, c.image_url 
       FROM bookings b 
       JOIN cars c ON b.car_id = c.id 
       WHERE b.user_id = $1 
       ORDER BY b.created_at DESC`,
      [user_id]
    );

    res.json({
      bookings: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Server error fetching bookings' });
  }
});

// Get single booking
router.get('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const user_id = req.user?.userId;
    const role = req.user?.role;

    let query = `
      SELECT b.*, c.name as car_name, c.year, c.make, c.model, c.image_url,
             u.email, u.first_name, u.last_name, u.phone
      FROM bookings b 
      JOIN cars c ON b.car_id = c.id 
      JOIN users u ON b.user_id = u.id
      WHERE b.id = $1
    `;
    
    const params = [id];
    
    // Non-admin can only see their own bookings
    if (role !== 'admin') {
      query += ' AND b.user_id = $2';
      params.push(user_id!);
    }

    const result = await pool.query(query, params);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Server error fetching booking' });
  }
});

// Cancel booking
router.patch('/:id/cancel', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const user_id = req.user?.userId;

    const result = await pool.query(
      `UPDATE bookings 
       SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 AND user_id = $2 AND status IN ('pending', 'confirmed') 
       RETURNING *`,
      [id, user_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found or cannot be cancelled' });
    }

    res.json({
      message: 'Booking cancelled successfully',
      booking: result.rows[0],
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Server error cancelling booking' });
  }
});

// Check car availability for dates
router.post('/check-availability', async (req, res: Response) => {
  try {
    const { car_id, start_date, end_date } = req.body;

    const result = await pool.query(
      `SELECT * FROM bookings 
       WHERE car_id = $1 
       AND status IN ('pending', 'confirmed')
       AND (
         (start_date <= $2 AND end_date >= $2) OR
         (start_date <= $3 AND end_date >= $3) OR
         (start_date >= $2 AND end_date <= $3)
       )`,
      [car_id, start_date, end_date]
    );

    res.json({
      available: result.rows.length === 0,
      conflictingBookings: result.rows.length,
    });
  } catch (error) {
    console.error('Check availability error:', error);
    res.status(500).json({ error: 'Server error checking availability' });
  }
});

export default router;