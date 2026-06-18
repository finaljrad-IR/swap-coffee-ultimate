import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { TonService } from './services/ton.service.js';
import type { ApiResponse, ApiError, Wallet } from './types/index.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: Express = express();
const PORT = Number(process.env.PORT) || 3000;
const tonService = new TonService(process.env.TONCENTER_API_KEY!);

// ===== Middleware =====
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb' }));

// ===== Rate Limiting =====
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// ===== Static Files =====
app.use(express.static('dist'));
app.use(express.static('public'));

// ===== Health Check =====
app.get('/health', (req: Request, res: Response) => {
  const response: ApiResponse<any> = {
    success: true,
    data: {
      status: 'healthy',
      version: '7.5.0',
      domain: process.env.DOMAIN,
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    },
    timestamp: Date.now()
  };
  res.json(response);
});

// ===== Wallet Endpoints =====
app.get('/api/wallet/balance/:address', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { address } = req.params;
    const balance = await tonService.getWalletBalance(address);
    const response: ApiResponse<any> = {
      success: true,
      data: { address, balance, balanceTon: (parseInt(balance) / 1e9).toFixed(2) },
      timestamp: Date.now()
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
});

app.get('/api/wallet/state/:address', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { address } = req.params;
    const state = await tonService.getWalletState(address);
    const response: ApiResponse<any> = {
      success: true,
      data: { address, state },
      timestamp: Date.now()
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// ===== Swap Endpoints =====
app.post('/api/swap/route', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { fromToken, toToken, amount, slippage = 0.01 } = req.body;

    if (!fromToken || !toToken || !amount) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_REQUEST', message: 'Missing required fields' },
        timestamp: Date.now()
      });
    }

    // Placeholder for actual routing logic
    const response: ApiResponse<any> = {
      success: true,
      data: {
        route: [{ from: fromToken, to: toToken, dex: 'stonfi' }],
        outputAmount: (BigInt(amount) * 95n / 100n).toString(),
        minOutputAmount: (BigInt(amount) * 90n / 100n).toString(),
        priceImpact: 0.05,
        fee: (BigInt(amount) / 100n).toString()
      },
      timestamp: Date.now()
    };
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// ===== Error Handler =====
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', error);

  const response: ApiResponse<null> = {
    success: false,
    error: {
      code: error.code || 'INTERNAL_ERROR',
      message: error.message || 'An unexpected error occurred'
    },
    timestamp: Date.now()
  };

  res.status(error.statusCode || 500).json(response);
});

// ===== 404 Handler =====
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found' },
    timestamp: Date.now()
  });
});

// ===== Start Server =====
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🖥️  Server running on http://localhost:${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api`);
  console.log(`🏥 Health: http://localhost:${PORT}/health\n`);
});
