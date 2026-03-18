import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  ConversationSession,
  SessionSchema
} from './schemas/session.schema';

import {
  ConversationEvent,
  EventSchema
} from './schemas/event.schema';

import { SessionsController } from './controllers/sessions.controller';
import { EventsController } from './controllers/events.controller';

import { SessionsService } from './services/sessions.service';
import { EventsService } from './services/events.service';

import { SessionsRepository } from './repositories/sessions.repository';
import { EventsRepository } from './repositories/events.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ConversationSession.name, schema: SessionSchema },
      { name: ConversationEvent.name, schema: EventSchema }
    ])
  ],
  controllers: [
    SessionsController,
    EventsController
  ],
  providers: [
    SessionsService,
    EventsService,
    SessionsRepository,
    EventsRepository
  ]
})
export class SessionsModule {}