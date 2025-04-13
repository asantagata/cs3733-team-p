/*
  Warnings:

  - You are about to drop the column `isFulfilled` on the `ServiceRequest` table. All the data in the column will be lost.
  - You are about to drop the column `otherLocationName` on the `ServiceRequest` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `ServiceRequest` table. All the data in the column will be lost.
  - You are about to drop the `MedicalEquipment` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[node_id]` on the table `HospitalLocation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `node_id` to the `HospitalLocation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `createdUsername` to the `ServiceRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `priority` to the `ServiceRequest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `ServiceRequest` table without a default value. This is not possible if the table is not empty.
  - Made the column `locationName` on table `ServiceRequest` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "MedicalEquipment" DROP CONSTRAINT "MedicalEquipment_request_id_fkey";

-- DropForeignKey
ALTER TABLE "ServiceRequest" DROP CONSTRAINT "ServiceRequest_locationName_fkey";

-- DropForeignKey
ALTER TABLE "ServiceRequest" DROP CONSTRAINT "ServiceRequest_username_fkey";

-- AlterTable
ALTER TABLE "HospitalLocation" ADD COLUMN     "node_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "ServiceRequest" DROP COLUMN "isFulfilled",
DROP COLUMN "otherLocationName",
DROP COLUMN "username",
ADD COLUMN     "assignedUsername" TEXT,
ADD COLUMN     "createdUsername" TEXT NOT NULL,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "priority" TEXT NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL,
ALTER COLUMN "locationName" SET NOT NULL;

-- DropTable
DROP TABLE "MedicalEquipment";

-- CreateTable
CREATE TABLE "EquipmentRequest" (
    "request_id" SERIAL NOT NULL,
    "equipment" TEXT NOT NULL,
    "reservationDuration" INTEGER NOT NULL,

    CONSTRAINT "EquipmentRequest_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "SanitationRequest" (
    "request_id" SERIAL NOT NULL,
    "hazardType" TEXT NOT NULL,
    "hazardLevel" TEXT NOT NULL,

    CONSTRAINT "SanitationRequest_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "SecurityRequest" (
    "request_id" SERIAL NOT NULL,
    "threatLevel" TEXT NOT NULL,
    "threatType" TEXT NOT NULL,

    CONSTRAINT "SecurityRequest_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "InterpreterRequest" (
    "request_id" SERIAL NOT NULL,
    "languageFrom" TEXT NOT NULL,

    CONSTRAINT "InterpreterRequest_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "Node" (
    "node_id" SERIAL NOT NULL,
    "xCoord" DOUBLE PRECISION NOT NULL,
    "yCoord" DOUBLE PRECISION NOT NULL,
    "floor" TEXT NOT NULL,

    CONSTRAINT "Node_pkey" PRIMARY KEY ("node_id")
);

-- CreateTable
CREATE TABLE "Edge" (
    "edge_id" SERIAL NOT NULL,
    "distance" INTEGER NOT NULL,
    "node1Id" INTEGER NOT NULL,
    "node2Id" INTEGER NOT NULL,

    CONSTRAINT "Edge_pkey" PRIMARY KEY ("edge_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Edge_node1Id_key" ON "Edge"("node1Id");

-- CreateIndex
CREATE UNIQUE INDEX "Edge_node2Id_key" ON "Edge"("node2Id");

-- CreateIndex
CREATE UNIQUE INDEX "HospitalLocation_node_id_key" ON "HospitalLocation"("node_id");

-- AddForeignKey
ALTER TABLE "ServiceRequest" ADD CONSTRAINT "ServiceRequest_assignedUsername_fkey" FOREIGN KEY ("assignedUsername") REFERENCES "Employee"("username") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EquipmentRequest" ADD CONSTRAINT "EquipmentRequest_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "ServiceRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SanitationRequest" ADD CONSTRAINT "SanitationRequest_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "ServiceRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SecurityRequest" ADD CONSTRAINT "SecurityRequest_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "ServiceRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterpreterRequest" ADD CONSTRAINT "InterpreterRequest_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "ServiceRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HospitalLocation" ADD CONSTRAINT "HospitalLocation_node_id_fkey" FOREIGN KEY ("node_id") REFERENCES "Node"("node_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Edge" ADD CONSTRAINT "Edge_node1Id_fkey" FOREIGN KEY ("node1Id") REFERENCES "Node"("node_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Edge" ADD CONSTRAINT "Edge_node2Id_fkey" FOREIGN KEY ("node2Id") REFERENCES "Node"("node_id") ON DELETE RESTRICT ON UPDATE CASCADE;
