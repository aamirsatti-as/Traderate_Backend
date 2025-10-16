import { Entity, PrimaryKey, Property } from '@mikro-orm/core';
import { ObjectId } from 'mongodb';
import { UserType, Providers } from '../enums/types';

@Entity()
export class User {
  @PrimaryKey()
  _id!: ObjectId;

  @Property({ nullable: true })
  name!: string;

  @Property({ unique: true })
  email!: string;

  @Property({ nullable: true })
  password!: string;

  @Property({ nullable: true })
  username!: string;
  
  @Property()
  provider!: Providers;

  @Property()
  user_type!: UserType;

  @Property({ nullable: true })
  role?: string;

  @Property({ nullable: true })
  image?: string;

  @Property({ type: 'number', nullable: true })
  balance?: number;

  @Property({ nullable: true })
  referral_code?: string;

  @Property({ type: 'number', nullable: true })
  referral_count?: number;

  @Property()
  createdAt = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt = new Date();
}
