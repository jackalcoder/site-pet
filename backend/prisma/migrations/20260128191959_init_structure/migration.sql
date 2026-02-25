/*
  Warnings:

  - You are about to drop the column `descricao` on the `Projeto` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `Projeto` table. All the data in the column will be lost.
  - Added the required column `description` to the `Projeto` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Projeto` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."ProjectType" AS ENUM ('pesquisa', 'ensino', 'extensao');

-- CreateEnum
CREATE TYPE "public"."ProjectStatus" AS ENUM ('Em_Andamento', 'Ativo', 'Planejado', 'Concluido');

-- AlterTable
ALTER TABLE "public"."Projeto" DROP COLUMN "descricao",
DROP COLUMN "nome",
ADD COLUMN     "category" TEXT,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "participants" TEXT[],
ADD COLUMN     "status" "public"."ProjectStatus",
ADD COLUMN     "tags" TEXT[],
ADD COLUMN     "title" TEXT NOT NULL,
ADD COLUMN     "type" "public"."ProjectType",
ADD COLUMN     "year" TEXT;

-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");
