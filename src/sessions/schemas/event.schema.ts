import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EventDocument = ConversationEvent & Document;

@Schema()
export class ConversationEvent {

  @Prop({ required: true })
  eventId: string;

  @Prop({ required: true })
  sessionId: string;

  @Prop({
    enum: ['user_speech', 'bot_speech', 'system']
  })
  type: string;

  @Prop({ type: Object })
  payload: any;

  @Prop({ required: true })
  timestamp: Date;
}

export const EventSchema =
  SchemaFactory.createForClass(ConversationEvent);

EventSchema.index(
  { sessionId: 1, eventId: 1 },
  { unique: true }
);

EventSchema.index(
  { sessionId: 1, timestamp: 1 }
);