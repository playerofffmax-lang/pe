import { Pool } from '@neondatabase/serverless';

export const runtime = 'edge';

// We rely on DATABASE_URL env var, but for now we might need to handle the case where it's not set locally.
// User provided: postgresql://neondb_owner:npg_dStRbWlu13Cw@ep-sparkling-bread-a1t4y1i2-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
// We will throw if not set, prompting user to set it.
const getDbUrl = () => {
    return process.env.DATABASE_URL;
};

export const getDb = () => {
    const connectionString = getDbUrl();
    if (!connectionString) {
        throw new Error("DATABASE_URL is not defined");
    }
    return new Pool({ connectionString });
};
