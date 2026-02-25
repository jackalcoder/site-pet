/*
  Warnings:

  - You are about to drop the column `fotoUrl` on the `Projeto` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Projeto" DROP COLUMN "fotoUrl",
ADD COLUMN     "images" TEXT[];
