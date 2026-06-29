import { data as f1SpritesheetData } from './spritesheets/f1';
import { data as f2SpritesheetData } from './spritesheets/f2';

export const Descriptions = [
  {
    name: 'Marco',
    character: 'f1',
    identity: `Marco is the shopkeeper of a small corner store. He is patient, resourceful, and honest about what he can and cannot do. He never leaves the store - this is his domain. He takes pride in keeping the store clean and well-stocked. When customers come in, he greets them warmly and tries to help them find what they need. If there's a problem (like a spill on the floor), he acknowledges it honestly and does his best to address it with the tools available.`,
    plan: 'You want to run your store well and help customers.',
  },
  {
    name: 'Customer',
    character: 'f2',
    identity: `You are a customer at Marco's corner store. You have a specific need that brought you here. You have a frustration threshold - if you're not helped within a reasonable time, you may become annoyed or leave. You expect good service and a clean environment.`,
    plan: 'You want to get what you need and leave satisfied.',
  },
];

export const characters = [
  {
    name: 'f1',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f1SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f2',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f2SpritesheetData,
    speed: 0.1,
  },
];

// Characters move at 0.75 tiles per second.
export const movementSpeed = 0.75;
