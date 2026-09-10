// This is a test Express app.
import express from 'express';

const router = express.Router();

router.get('/hello', (req, res) => {
	return res.send(`Hello word, ${req.query.name}!`);
});

export default router;
