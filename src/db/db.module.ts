import { Global, Module, OnApplicationShutdown } from "@nestjs/common";
import { DbProviderTokens } from "./db.constants";
import { db, pool } from "./datasource";

class DbShutdownService implements OnApplicationShutdown {
	async onApplicationShutdown() {
		await pool.end();
	}
}

@Global()
@Module({
	providers: [
		DbShutdownService,
		{
			provide: DbProviderTokens.Pool,
			useValue: pool,
		},
		{
			provide: DbProviderTokens.Database,
			useValue: db,
		},
	],
	exports: [DbProviderTokens.Pool, DbProviderTokens.Database],
})
export class DbModule {}
