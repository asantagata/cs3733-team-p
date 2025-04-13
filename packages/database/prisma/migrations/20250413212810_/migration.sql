/*
  Warnings:

  - You are about to drop the column `node1Id` on the `Edge` table. All the data in the column will be lost.
  - You are about to drop the column `node2Id` on the `Edge` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Edge" DROP CONSTRAINT "Edge_node1Id_fkey";

-- DropForeignKey
ALTER TABLE "Edge" DROP CONSTRAINT "Edge_node2Id_fkey";

-- DropIndex
DROP INDEX "Edge_node1Id_key";

-- DropIndex
DROP INDEX "Edge_node2Id_key";

-- AlterTable
ALTER TABLE "Edge" DROP COLUMN "node1Id",
DROP COLUMN "node2Id";

-- CreateTable
CREATE TABLE "NodesInEdges" (
    "node_id" INTEGER NOT NULL,
    "edge_id" INTEGER NOT NULL,

    CONSTRAINT "NodesInEdges_pkey" PRIMARY KEY ("node_id","edge_id")
);

-- AddForeignKey
ALTER TABLE "NodesInEdges" ADD CONSTRAINT "NodesInEdges_node_id_fkey" FOREIGN KEY ("node_id") REFERENCES "Node"("node_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NodesInEdges" ADD CONSTRAINT "NodesInEdges_edge_id_fkey" FOREIGN KEY ("edge_id") REFERENCES "Edge"("edge_id") ON DELETE RESTRICT ON UPDATE CASCADE;
