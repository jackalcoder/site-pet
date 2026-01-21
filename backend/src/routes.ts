// backend/src/routes.ts

import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const routes = Router();

// ROTA PARA LISTAR PROJETOS (CORRIGE O ERRO 404)
routes.get('/projetos', async (request, response) => {
  try {
    const projetos = await prisma.projeto.findMany({
      orderBy: {
        createdAt: 'desc', // Opcional: lista os mais recentes primeiro
      },
    });
    return response.json(projetos);
  } catch (error) {
    console.error("Erro ao buscar projetos:", error);
    return response.status(500).json({ message: "Erro interno ao buscar projetos." });
  }
});

// ROTA PARA CRIAR UM NOVO PROJETO (CORRIGE O ERRO 400)
routes.post('/projetos', async (request, response) => {
  const { 
    title, 
    description, 
    fotoUrl,
    category,
    type,
    participants,
    status,
    year,
    tags
  } = request.body;

  // Validação básica para garantir que o título não está vazio
  if (!title) {
    return response.status(400).json({ message: "O título é obrigatório." });
  }

  try {
    const novoProjeto = await prisma.projeto.create({
      data: {
        title,
        description,
        fotoUrl,
        category,
        participants,
        year,
        tags,
        // Garante que valores vazios sejam salvos como nulos para enums opcionais
        type: type || null,
        status: status || null,
      },
    });
    return response.status(201).json(novoProjeto);
  } catch (error) {
    console.error("Erro ao criar projeto no backend:", error);
    return response.status(400).json({ message: "Erro ao criar projeto, verifique os dados enviados." });
  }
});

// ROTA PARA DELETAR PROJETO
routes.delete('/projetos/:id', async (request, response) => {
  const { id } = request.params;
  try {
    await prisma.projeto.delete({ where: { id } });
    return response.status(204).send();
  } catch (error) {
    console.error("Erro ao deletar projeto:", error);
    return response.status(500).json({ message: "Erro ao deletar projeto." });
  }
});

// ROTA PARA EDITAR PROJETO
routes.put('/projetos/:id', async (request, response) => {
  const { id } = request.params;
  const data = request.body;
  try {
    const projetoAtualizado = await prisma.projeto.update({
      where: { id },
      data,
    });
    return response.json(projetoAtualizado);
  } catch (error) {
    console.error("Erro ao atualizar projeto:", error);
    return response.status(500).json({ message: "Erro ao atualizar projeto." });
  }
});


export default routes;