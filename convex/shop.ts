import { internalMutation } from './_generated/server';
import { insertInput } from './aiTown/insertInput';

const CUSTOMER_NEEDS = [
  'a bottle of water',
  'a bag of chips',
  'change for a twenty',
  'a phone charger',
  'directions to the nearest pharmacy',
  'to use the bathroom',
];

const CUSTOMER_TYPES = ['regular', 'karen', 'confused'];

export const spawnCustomer = internalMutation({
  args: {},
  handler: async (ctx) => {
    const worldStatus = await ctx.db
      .query('worldStatus')
      .filter((q) => q.eq(q.field('isDefault'), true))
      .unique();
    if (!worldStatus || worldStatus.status !== 'running') return;

    const archetype = CUSTOMER_TYPES[Math.floor(Math.random() * CUSTOMER_TYPES.length)];
    const need = CUSTOMER_NEEDS[Math.floor(Math.random() * CUSTOMER_NEEDS.length)];
    const frustrationThreshold = archetype === 'karen' ? 1 : archetype === 'confused' ? 5 : 3;

    const identity =
      `You are a customer at a corner store. Your need is: "${need}". ` +
      `Your type is: ${archetype}. Your frustration threshold is ${frustrationThreshold} (lower = easier to upset). ` +
      `If you are a karen, escalate quickly if your need is not met. ` +
      `If you are confused, ask clarifying questions. ` +
      `If you are regular, be polite and patient up to your threshold, then leave. ` +
      `Once your need is met or you give up, say goodbye and end the conversation.`;

    const plan = `Get your need met: "${need}". Leave when done or frustrated.`;

    await insertInput(ctx, worldStatus.worldId, 'createAgent', {
      descriptionIndex: 1,
      customIdentity: identity,
      customPlan: plan,
    });

    const envState = await ctx.db
      .query('environmentState')
      .withIndex('by_worldId', (q) => q.eq('worldId', worldStatus.worldId))
      .first();
    if (envState) {
      await ctx.db.patch(envState._id, {
        customerQueueLength: envState.customerQueueLength + 1,
      });
    }
  },
});
