import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

function parseOperands(a: unknown, b: unknown): { a: number; b: number } | null {
  if (typeof a !== 'string' || typeof b !== 'string') return null;
  if (a.trim() === '' || b.trim() === '') return null;

  const numA = Number(a);
  const numB = Number(b);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) return null;
  return { a: numA, b: numB };
}

app.get('/api/v1/add', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a + operands.b });
});

app.get('/api/v1/subtract', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a - operands.b });
});

app.get('/api/v1/multiply', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a * operands.b });
});

app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  if (operands.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.status(200).json({ result: operands.a / operands.b });
});