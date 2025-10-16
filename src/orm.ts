import { MikroORM, EntityManager, RequestContext } from '@mikro-orm/core';
import config from '../mikro-orm.config';

let ormInstance: MikroORM | null = null;

export const initORM = async (): Promise<MikroORM> => {
  if (!ormInstance) {
    ormInstance = await MikroORM.init(config);
  }
  return ormInstance;
};

/**
 * Helper to get EntityManager from current RequestContext.
 * Throws error if called outside request scope.
 */

export const getEm = (): EntityManager => {
  const em = RequestContext.getEntityManager();
  if (!em) throw new Error('No EntityManager found in RequestContext');
  return em;
};
