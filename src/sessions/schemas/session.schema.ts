import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SessionDocument = ConversationSession & Document;

@Schema({ timestamps: true })
export class ConversationSession {

  @Prop({ required: true })
  sessionId: string;

  @Prop({
    enum: ['initiated', 'active', 'completed', 'failed'],
    default: 'initiated'
  })
  status: string;

  @Prop()
  language: string;

  @Prop({ default: Date.now })
  startedAt: Date;

  @Prop({ default: null })
  endedAt: Date;

  @Prop({ type: Object })
  metadata: any;
}

export const SessionSchema =
  SchemaFactory.createForClass(ConversationSession);

// define index only once
SessionSchema.index({ sessionId: 1 }, { unique: true });