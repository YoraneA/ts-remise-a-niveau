import { Module } from "@nestjs/common";
import { FeatureFlagGuard } from "./feature-flag.guard";
import { FeatureFlagService } from "./feature-flag.service";
import { FlagsController } from "./flags.controller";
import { TimelineController } from "./timeline.controller";

@Module({
  controllers: [FlagsController, TimelineController],
  providers: [FeatureFlagService, FeatureFlagGuard],
  exports: [FeatureFlagService, FeatureFlagGuard],
})
export class FlagsModule {}
