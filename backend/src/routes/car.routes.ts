import { Router, Request, Response } from 'express';
import { pool } from '../server';
import { authenticateToken, isAdmin, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Get all cars with filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const { transmission, body_style, min_seats, status } = req.query;

    let query = 'SELECT * FROM cars WHERE 1=1';
    const params: any[] = [];
    let paramIndex = 1;

    if (transmission) {
      query += ` AND transmission = $${paramIndex}`;
      params.push(transmission);
      paramIndex++;
    }

    if (body_style) {
      query += ` AND body_style = $${paramIndex}`;
      params.push(body_style);
      paramIndex++;
    }

    if (min_seats) {
      query += ` AND seats >= $${paramIndex}`;
      params.push(parseInt(min_seats as string));
      paramIndex++;
    }

    if (status) {
      query += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    } else {
      query += ` AND status = 'available'`;
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);

    res.json({
      cars: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Get cars error:', error);
    res.status(500).json({ error: 'Server error fetching cars' });
  }
});

// Get single car by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query('SELECT * FROM cars WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Car not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get car error:', error);
    res.status(500).json({ error: 'Server error fetching car' });
  }
});

// Get filter options
router.get('/filters/options', async (req: Request, res: Response) => {
  try {
    const transmissions = await pool.query(
      'SELECT DISTINCT transmission FROM cars WHERE transmission IS NOT NULL'
    );
    const bodyStyles = await pool.query(
      'SELECT DISTINCT body_style FROM cars WHERE body_style IS NOT NULL'
    );
    const seats = await pool.query(
      'SELECT DISTINCT seats FROM cars WHERE seats IS NOT NULL ORDER BY seats'
    );

    res.json({
      transmissions: transmissions.rows.map((r) => r.transmission),
      bodyStyles: bodyStyles.rows.map((r) => r.body_style),
      seats: seats.rows.map((r) => r.seats),
    });
  } catch (error) {
    console.error('Get filters error:', error);
    res.status(500).json({ error: 'Server error fetching filters' });
  }
});

// Create car (Admin only)
router.post(
  '/',
  authenticateToken,
  isAdmin,
  async (req: AuthRequest, res: Response) => {
    try {
      const {
        name,
        year,
        make,
        model,
        description,
        price_per_day,
        transmission,
        body_style,
        seats,
        color,
        image_url,
        additional_images,
        features,
      } = req.body;

      const result = await pool.query(
        `INSERT INTO cars 
         (name, year, make, model, description, price_per_day, transmission, 
          body_style, seats, color, image_url, additional_images, features) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) 
         RETURNING *`,
        [
          name,
          year,
          make,
          model,
          description,
          price_per_day,
          transmission,
          body_style,
          seats,
          color,
          image_url,
          additional_images || [],
          features || [],
        ]
      );

      res.status(201).json({
        message: 'Car created successfully',
        car: result.rows[0],
      });
    } catch (error) {
      console.error('Create car error:', error);
      res.status(500).json({ error: 'Server error creating car' });
    }
  }
);

// Update car (Admin only)
router.put(
  '/:id',
  authenticateToken,
  isAdmin,
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      const {
        name,
        year,
        make,
        model,
        description,
        price_per_day,
        transmission,
        body_style,
        seats,
        color,
        image_url,
        additional_images,
        features,
        status,
      } = req.body;

      const result = await pool.query(
        `UPDATE cars 
         SET name = $1, year = $2, make = $3, model = $4, description = $5, 
             price_per_day = $6, transmission = $7, body_style = $8, seats = $9, 
             color = $10, image_url = $11, additional_images = $12, features = $13, 
             status = $14, updated_at = CURRENT_TIMESTAMP 
         WHERE id = $15 
         RETURNING *`,
        [
          name,
          year,
          make,
          model,
          description,
          price_per_day,
          transmission,
          body_style,
          seats,
          color,
          image_url,
          additional_images,
          features,
          status,
          id,
        ]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Car not found' });
      }

      res.json({
        message: 'Car updated successfully',
        car: result.rows[0],
      });
    } catch (error) {
      console.error('Update car error:', error);
      res.status(500).json({ error: 'Server error updating car' });
    }
  }
);

// Delete car (Admin only)
router.delete(
  '/:id',
  authenticateToken,
  isAdmin,
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;

      const result = await pool.query(
        'DELETE FROM cars WHERE id = $1 RETURNING id',
        [id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Car not found' });
      }

      res.json({ message: 'Car deleted successfully' });
    } catch (error) {
      console.error('Delete car error:', error);
      res.status(500).json({ error: 'Server error deleting car' });
    }
  }
);

export default router;