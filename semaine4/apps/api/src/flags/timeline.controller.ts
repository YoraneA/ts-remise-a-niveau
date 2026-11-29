import { Controller, Get } from "@nestjs/common";

// TODO : protéger la route avec @RequireFlag("nouvelle_timeline") et @UseGuards(FeatureFlagGuard)
@Controller("timeline")
export class TimelineController {
  @Get()
  get() {
    return { screen: "nouvelle timeline" };
  }
}
