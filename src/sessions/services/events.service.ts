import {
    Injectable,
    NotFoundException,
    ConflictException
  } from '@nestjs/common';
  
  import { SessionsRepository } from '../repositories/sessions.repository';
  import { EventsRepository } from '../repositories/events.repository';
  
  @Injectable()
  export class EventsService {
  
    constructor(
      private sessionsRepo: SessionsRepository,
      private eventsRepo: EventsRepository
    ) {}
  
    async addEvent(sessionId: string, dto) {
  
      const session =
        await this.sessionsRepo.findBySessionId(sessionId);
  
      if (!session) {
        throw new NotFoundException('Session not found');
      }
  
      try {
  
        return await this.eventsRepo.createEvent({
          ...dto,
          sessionId
        });
  
      } catch (err) {
  
        if (err.code === 11000) {
          throw new ConflictException('Duplicate event');
        }
  
        throw err;
      }
    }
  }