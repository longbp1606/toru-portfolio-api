export const TableNames = {
	Sample: "sample",
};

export const DbProviderTokens = {
	Pool: "PG_POOL",
	Database: "DRIZZLE_DB",
} as const;

export const ColumnNames = {
	Sample: {
		id: "sample_id",
		name: "sample_name",
		age: "sample_age",
	},
};

export const IndexNames = {
	Sample: {
		age: "idx_sample_sample_age",
	},
};
