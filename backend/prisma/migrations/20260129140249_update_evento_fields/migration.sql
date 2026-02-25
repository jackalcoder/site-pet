/*
  Warnings:

  - Added the required column `horario` to the `Evento` table without a default value. This is not possible if the table is not empty.
  - Added the required column `local` to the `Evento` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipo` to the `Evento` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Evento" ADD COLUMN     "horario" TEXT NOT NULL,
ADD COLUMN     "local" TEXT NOT NULL,
ADD COLUMN     "ministrante" TEXT,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'Inscrições Abertas',
ADD COLUMN     "tipo" TEXT NOT NULL;
