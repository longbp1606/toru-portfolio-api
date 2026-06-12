import { ColumnNames, IndexNames, TableNames } from "@db/db.constants";
import { index, integer, pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const sampleTable = pgTable(
	TableNames.Sample,
	{
		id: serial(ColumnNames.Sample.id).primaryKey(),
		name: varchar(ColumnNames.Sample.name, { length: 255 }).notNull(),
		age: integer(ColumnNames.Sample.age).notNull(),
	},
	(table) => [index(IndexNames.Sample.age).on(table.age)],
);

export type Sample = typeof sampleTable.$inferSelect;
export type NewSample = typeof sampleTable.$inferInsert;
