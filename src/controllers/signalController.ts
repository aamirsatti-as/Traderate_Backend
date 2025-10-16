import { Request, Response } from 'express';
import { MikroORM } from '@mikro-orm/mongodb';
import config from '../../mikro-orm.config';
import { Signal } from '../models/signalModal';
import { User } from '../models/userModel';
import { ApiError } from '../utils/apiError';
import { getEm } from '../orm';

export const createSignal = async (req: Request, res: Response) => {
  const em = getEm();

  try {
    const userId = req.user?.userId;
    console.log('user ',userId)
    // Create signal using full request body
   
    const signal = new Signal();
    Object.assign(signal, {
      ...req.body,
      user: userId,
    });

    await em.persistAndFlush(signal);

    res.status(201).json({
      message: 'Signal created successfully',
      data: signal,
      success: true,
    });
  } catch (err) {
    console.error('Create Signal Error:', err);
    if (err instanceof ApiError) {
      return res.status(err.statusCode).json({ error: err.message, success:false });
    }
    res.status(500).json({ error: 'Failed to create signal', success:false });
  }
};

export const getAllSignals = async (req: Request, res: Response) => {
  const orm = await MikroORM.init(config);
  const em = orm.em.fork();
  try {
    const signals = await em.find(Signal, {}, { populate: ['user'], orderBy: { createdAt: 'desc' } });

    res.status(200).json({
      message: 'Signals fetched successfully',
      data: signals,
      success: true
    });
  } catch (err) {
    console.error('Get Signals Error:', err);
    res.status(500).json({ error: 'Failed to fetch signals' });
  }
};
