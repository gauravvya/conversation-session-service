import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';
import { SessionsService } from '../services/sessions.service';

@Controller('sessions')
export class SessionsController {

  constructor(private sessionsService: SessionsService) {}

  @Post()
  createSession(@Body() body) {
    return this.sessionsService.createOrUpsert(body);
  }

  @Get(':sessionId')
  getSession(
    @Param('sessionId') sessionId: string,
    @Query('limit') limit = 20,
    @Query('offset') offset = 0
  ) {

    return this.sessionsService.getSession(
      sessionId,
      Number(limit),
      Number(offset)
    );
  }

  @Post(':sessionId/complete')
  completeSession(@Param('sessionId') sessionId: string) {

    return this.sessionsService.completeSession(sessionId);
  }
}