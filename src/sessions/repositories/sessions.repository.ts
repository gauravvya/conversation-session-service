import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ConversationSession } from '../schemas/session.schema';
import { Model } from 'mongoose';

@Injectable()
export class SessionsRepository {

  constructor(
    @InjectModel(ConversationSession.name)
    private sessionModel: Model<ConversationSession>
  ) {}

  async upsertSession(data: any) {

    return this.sessionModel.findOneAndUpdate(
      { sessionId: data.sessionId },
      {
        $setOnInsert: {
          ...data,
          status: 'initiated',
          startedAt: new Date()
        }
      },
      {
        upsert: true,
        new: true
      }
    );
  }

  async findBySessionId(sessionId: string) {
    return this.sessionModel.findOne({ sessionId });
  }

  async completeSession(sessionId: string) {
    return this.sessionModel.updateOne(
      { sessionId, status: { $ne: 'completed' } },
      {
        $set: {
          status: 'completed',
          endedAt: new Date()
        }
      }
    );
  }
}