import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
} from '@mikro-orm/core';
import { User } from '../models/userModel';
import { ObjectId } from '@mikro-orm/mongodb';
import { SIGNAL_TYPE } from '../enums/types';

@Entity()
export class Signal {
  @PrimaryKey()
  _id!: ObjectId;

  @Property()
  start_date!: Date;

  @Property()
  end_date!: Date;

  @Property()
  price!: number;

  @Property()
  type!: SIGNAL_TYPE;

  @Property()
  coin!: string;

  // @Property()
  // stage!: string;

  @Property()
  is_public: boolean = true;

  @ManyToOne(() => User)
  user!: User;

  @Property({ onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}
