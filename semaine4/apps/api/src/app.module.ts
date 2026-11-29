import { Module } from "@nestjs/common";
import { FlagsModule } from "./flags/flags.module";
import { UploadsModule } from "./uploads/uploads.module";

@Module({
  imports: [
    FlagsModule,
    UploadsModule,
    // TODO jour 5 : TypeOrmModule.forRoot(dataSourceOptions) (voir ./data-source) et TasksModule
  ],
})
export class AppModule {}
