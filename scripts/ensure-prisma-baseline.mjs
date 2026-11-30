import { spawnSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";
import { fileURLToPath } from "node:url";

const BASELINE_MIGRATIONS = [
  "20260505065159_init",
  "20260505065342_hodadd_vehicle_name_unique",
  "20260505065818_hodopadd_hotel_name_unique",
  "20260505065901_y",
  "20260505075415_add_pricing_config",
  "20260505075736_add_fuel_surcharge_to_pricing_config",
  "20260505080951_add_transport_pricing_per_route",
];

const REQUIRED_COLUMNS = {
  Destination: ["id", "name", "slug"],
  Hotel: ["id", "name", "destinationId"],
  HotelRoom: ["id", "hotelId", "roomType"],
  SeasonalPrice: ["id", "roomId", "season"],
  Vehicle: ["id", "name"],
  Tour: ["id", "slug", "destinationId", "vehicleId"],
  Lead: ["id", "name", "phone"],
  Booking: ["id", "tourId", "roomId"],
  Review: ["id", "name"],
  Route: ["id", "slug"],
  PricingConfig: ["id", "fuelSurchargePercentage"],
  TransportPricing: [
    "id",
    "routeId",
    "vehicleId",
    "fuelPricePerLiter",
    "dailyRentalRate",
    "vehicleAverageConsumption",
  ],
};

const REQUIRED_INDEXES = [
  "Vehicle_name_key",
  "Hotel_name_key",
  "HotelRoom_hotelId_roomType_key",
  "TransportPricing_routeId_vehicleId_key",
];

const NEW_MIGRATION_TABLES = [
  "TransportSettings",
  "TransportVehicleConfig",
  "RouteDistanceCache",
];

const prisma = new PrismaClient();

async function baselineExistingDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to inspect Prisma migration state.");
  }

  const [migrationTable] = await prisma.$queryRaw`
    SELECT to_regclass(format('%I.%I', current_schema(), '_prisma_migrations')) IS NOT NULL AS "exists"
  `;

  if (migrationTable.exists) {
    const [migrationCount] = await prisma.$queryRaw`
      SELECT COUNT(*)::int AS "count" FROM "_prisma_migrations"
    `;

    if (migrationCount.count > 0) {
      return;
    }
  }

  const tables = await prisma.$queryRaw`
    SELECT tablename AS "name"
    FROM pg_catalog.pg_tables
    WHERE schemaname = current_schema()
  `;
  const tableNames = new Set(tables.map(({ name }) => name));
  const applicationTables = [...tableNames].filter(
    (name) => name !== "_prisma_migrations",
  );

  if (applicationTables.length === 0) {
    console.log("No existing application tables found; Prisma will initialize the database.");
    return;
  }

  const missingTables = Object.keys(REQUIRED_COLUMNS).filter(
    (name) => !tableNames.has(name),
  );
  const existingNewTables = NEW_MIGRATION_TABLES.filter((name) =>
    tableNames.has(name),
  );
  const columns = await prisma.$queryRaw`
    SELECT table_name AS "tableName", column_name AS "columnName"
    FROM information_schema.columns
    WHERE table_schema = current_schema()
  `;
  const columnsByTable = new Map();
  for (const { tableName, columnName } of columns) {
    if (!columnsByTable.has(tableName)) {
      columnsByTable.set(tableName, new Set());
    }
    columnsByTable.get(tableName).add(columnName);
  }

  const missingColumns = Object.entries(REQUIRED_COLUMNS).flatMap(
    ([tableName, requiredColumns]) =>
      requiredColumns
        .filter(
          (columnName) => !columnsByTable.get(tableName)?.has(columnName),
        )
        .map((columnName) => `${tableName}.${columnName}`),
  );
  const indexes = await prisma.$queryRaw`
    SELECT indexname AS "name"
    FROM pg_catalog.pg_indexes
    WHERE schemaname = current_schema()
  `;
  const indexNames = new Set(indexes.map(({ name }) => name));
  const missingIndexes = REQUIRED_INDEXES.filter(
    (name) => !indexNames.has(name),
  );

  if (
    missingTables.length > 0 ||
    missingColumns.length > 0 ||
    missingIndexes.length > 0 ||
    existingNewTables.length > 0
  ) {
    throw new Error(
      [
        "Refusing to baseline an unrecognized or partially migrated database.",
        missingTables.length > 0
          ? `Missing legacy tables: ${missingTables.join(", ")}.`
          : "",
        missingColumns.length > 0
          ? `Missing legacy columns: ${missingColumns.join(", ")}.`
          : "",
        missingIndexes.length > 0
          ? `Missing legacy indexes: ${missingIndexes.join(", ")}.`
          : "",
        existingNewTables.length > 0
          ? `New migration tables already exist: ${existingNewTables.join(", ")}.`
          : "",
      ]
        .filter(Boolean)
        .join(" "),
    );
  }

  console.log("Recognized the existing legacy schema; baselining its applied migrations.");
  const prismaCli = fileURLToPath(
    new URL("../node_modules/prisma/build/index.js", import.meta.url),
  );

  for (const migration of BASELINE_MIGRATIONS) {
    const result = spawnSync(
      process.execPath,
      [prismaCli, "migrate", "resolve", "--applied", migration],
      { stdio: "inherit" },
    );

    if (result.error) {
      throw result.error;
    }
    if (result.status !== 0) {
      throw new Error(`Unable to baseline Prisma migration ${migration}.`);
    }
  }
}

baselineExistingDatabase()
  .catch((error) => {
    console.error("Unable to prepare Prisma migration baseline:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
