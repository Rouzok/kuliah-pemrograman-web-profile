-- CreateTable
CREATE TABLE "Jadwal" (
    "id" SERIAL NOT NULL,
    "hari" TEXT NOT NULL,
    "mataKuliah" TEXT NOT NULL,
    "jam" TEXT NOT NULL,

    CONSTRAINT "Jadwal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Jadwal_hari_jam_key" ON "Jadwal"("hari", "jam");
