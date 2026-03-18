import { Injectable, NotFoundException } from '@nestjs/common';
import { SessionsRepository } from '../repositories/sessions.repository';
import { EventsRepository } from '../repositories/events.repository';

@Injectable()
export class SessionsService {

  constructor(
    private sessionsRepo: SessionsRepository,
    private eventsRepo: EventsRepository
  ) {}

  createOrUpsert(dto) {
    return this.sessionsRepo.upsertSession(dto);
  }

  async getSession(sessionId: string, limit: number, offset: number) {

    const session =
      await this.sessionsRepo.findBySessionId(sessionId);

    if (!session) {
      throw new NotFoundException('Session not found');
    }

    const events =
      await this.eventsRepo.findEvents(sessionId, limit, offset);

    return {
      session,
      events
    };
  }

  completeSession(sessionId: string) {
    return this.sessionsRepo.completeSession(sessionId);
  }
}