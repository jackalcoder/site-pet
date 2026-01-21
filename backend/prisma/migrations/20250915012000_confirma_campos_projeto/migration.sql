/*
  Warnings:

  - You are about to drop the column `category` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `participants` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `tags` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `Projeto` table. All the data in the column will be lost.
  - Added the required column `descricao` to the `Projeto` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nome` to the `Projeto` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Projeto" DROP COLUMN "category",
DROP COLUMN "description",
DROP COLUMN "participants",
DROP COLUMN "status",
DROP COLUMN "tags",
DROP COLUMN "title",
DROP COLUMN "type",
DROP COLUMN "year",
ADD COLUMN     "descricao" TEXT NOT NULL,
ADD COLUMN     "fotoUrl" TEXT,
ADD COLUMN     "nome" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "public"."Evento" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "data" TIMESTAMP(3) NOT NULL,
    "vagasTotais" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Evento_pkey" PRIMARY KEY ("id")
);
