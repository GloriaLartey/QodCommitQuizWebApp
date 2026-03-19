import type { Request, Response, NextFunction } from 'express';
import { items } from '../models/item.js';
import type { Item } from '../models/item.js';

// Create an item
export const createItem = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const newItem: Item = { id: Date.now(), name };
    items.push(newItem);
    res.status(201).json(newItem);
  } catch (error) {
    next(error);
  }
};

// Read all items
export const getItems = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// Read single item
export const getItemById = (req: Request, res: Response, next: NextFunction) => {
  try {
    const idParam = req.params.id;

    if (!idParam || Array.isArray(idParam)) {
      return res.status(400).json({ message: 'Invalid id parameter' });
    }

    const id = parseInt(idParam, 10);
    const item = items.find((i) => i.id === id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Update an item
export const updateItem = (req: Request, res: Response, next: NextFunction) => {
  try {
    const idParam = req.params.id;

    if (!idParam || Array.isArray(idParam)) {
      return res.status(400).json({ message: 'Invalid id parameter' });
    }

    const id = parseInt(idParam, 10);
    const { name } = req.body;

    const itemIndex = items.findIndex((i) => i.id === id);
    const item = items[itemIndex];

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    item.name = name;
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Delete an item
export const deleteItem = (req: Request, res: Response, next: NextFunction) => {
  try {
    const idParam = req.params.id;

    if (!idParam || Array.isArray(idParam)) {
      return res.status(400).json({ message: 'Invalid id parameter' });
    }

    const id = parseInt(idParam, 10);
    const itemIndex = items.findIndex((i) => i.id === id);
    const item = items[itemIndex];

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    const deletedItem = items.splice(itemIndex, 1)[0];
    res.json(deletedItem);
  } catch (error) {
    next(error);
  }
};