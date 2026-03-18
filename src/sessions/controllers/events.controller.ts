import { Controller, Post, Param, Body } from '@nestjs/common';
import { EventsService } from '../services/events.service';

@Controller('sessions/:sessionId/events')
export class EventsController {

  constructor(private eventsService: EventsService) {}

  @Post()
  addEvent(
    @Param('sessionId') sessionId: string,
    @Body() body
  ) {

    return this.eventsService.addEvent(sessionId, body);
  }
}