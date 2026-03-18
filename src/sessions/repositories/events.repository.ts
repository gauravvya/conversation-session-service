import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ConversationEvent } from '../schemas/event.schema';
import { Model } from 'mongoose';

@Injectable()
export class EventsRepository {

  constructor(
    @InjectModel(ConversationEvent.name)
    private eventModel: Model<ConversationEvent>
  ) {}

  async createEvent(data: any) {
    return this.eventModel.create(data);
  }

  async findEvents(sessionId: string, limit: number, offset: number) {

    return this.eventModel
      .find({ sessionId })
      .sort({ timestamp: 1 })
      .skip(offset)
      .limit(limit);
  }
}