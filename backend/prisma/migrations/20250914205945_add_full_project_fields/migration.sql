/*
  Warnings:

  - You are about to drop the column `descricao` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `fotoUrl` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the `Evento` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `category` to the `Projeto` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Projeto` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Projeto` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Projeto` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `Projeto` table without a default value. This is not possible if the table is not empty.
  - Added the required column `year` to the `Projeto` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Projeto" DROP COLUMN "descricao",
DROP COLUMN "fotoUrl",
DROP COLUMN "nome",
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "participants" TEXT[],
ADD COLUMN     "status" TEXT NOT NULL,
ADD COLUMN     "tags" TEXT[],
ADD COLUMN     "title" TEXT NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL,
ADD COLUMN     "year" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."Evento";
