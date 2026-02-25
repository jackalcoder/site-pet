import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const routes = Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "default_secret";

routes.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Credenciais inválidas' });
  }

  const token = jwt.sign(
    { id: user.id }, 
    JWT_SECRET, 
    { expiresIn: '1d' }
  );

  return res.json({
    user: { id: user.id, name: user.name, email: user.email },
    token,
  });
});

routes.get('/projetos', async (req: Request, res: Response) => {
  try {
    const projetos = await prisma.projeto.findMany({ orderBy: { createdAt: 'desc' } });
    return res.json(projetos);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar projetos" });
  }
});

routes.get('/projetos/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const projeto = await prisma.projeto.findUnique({ where: { id } });
    if (!projeto) return res.status(404).json({ message: "Projeto não encontrado" });
    return res.json(projeto);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar projeto" });
  }
});

routes.get('/eventos', async (req: Request, res: Response) => {
  try {
    const eventos = await prisma.evento.findMany({ orderBy: { data: 'asc' } });
    return res.json(eventos);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar eventos" });
  }
});

routes.get('/eventos/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const evento = await prisma.evento.findUnique({ where: { id } });
    if (!evento) return res.status(404).json({ message: "Evento não encontrado" });
    return res.json(evento);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar evento" });
  }
});

routes.get('/noticias', async (req: Request, res: Response) => {
  try {
    const noticias = await prisma.noticia.findMany({ orderBy: { date: 'desc' } });
    return res.json(noticias);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar notícias" });
  }
});

routes.get('/noticias/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const noticia = await prisma.noticia.findUnique({ where: { id } });
    if (!noticia) return res.status(404).json({ message: "Notícia não encontrada" });
    return res.json(noticia);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar notícia" });
  }
});

routes.post('/inscricoes', async (req: Request, res: Response) => {
  const { nome, email, tipo, eventoId } = req.body;

  try {
    const evento = await prisma.evento.findUnique({
      where: { id: eventoId },
      include: { _count: { select: { inscricoes: true } } }
    });

    if (!evento) return res.status(404).json({ message: "Evento não encontrado." });

    if (evento._count.inscricoes >= evento.vagasTotais) {
      await prisma.evento.update({ where: { id: eventoId }, data: { status: "Lotado" } });
      return res.status(400).json({ message: "Evento esgotado." });
    }

    const jaInscrito = await prisma.inscricao.findFirst({
      where: { email, eventoId }
    });

    if (jaInscrito) {
      return res.status(400).json({ message: "E-mail já inscrito neste evento." });
    }

    const inscricao = await prisma.inscricao.create({
      data: { nome, email, tipo, eventoId }
    });

    return res.status(201).json(inscricao);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao realizar inscrição." });
  }
});

routes.post('/projetos', async (req: Request, res: Response) => {
  const { title, description, images, category, type, participants, status, year, tags } = req.body;

  try {
    const projeto = await prisma.projeto.create({
      data: {
        title,
        description,
        images: images || [],
        category,
        type: type || null,
        participants: participants || [],
        status: status || null,
        year,
        tags: tags || []
      }
    });
    return res.status(201).json(projeto);
  } catch (error) {
    return res.status(400).json({ message: "Erro ao criar projeto" });
  }
});

routes.put('/projetos/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const projeto = await prisma.projeto.update({ where: { id }, data });
    return res.json(projeto);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar projeto" });
  }
});

routes.delete('/projetos/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.projeto.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Erro ao deletar projeto" });
  }
});

routes.post('/eventos', async (req: Request, res: Response) => {
  const { titulo, descricao, data, hora, local, tipo, capacidade, status, ministrante } = req.body;

  try {
    const evento = await prisma.evento.create({
      data: {
        nome: titulo,
        descricao,
        data: new Date(data),
        horario: hora,
        local,
        tipo,
        ministrante,
        status: status || "Inscrições Abertas",
        vagasTotais: Number(capacidade)
      }
    });
    return res.status(201).json(evento);
  } catch (error) {
    return res.status(400).json({ message: "Erro ao criar evento." });
  }
});

routes.put('/eventos/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, descricao, data, hora, local, tipo, capacidade, status, ministrante } = req.body;

  try {
    const evento = await prisma.evento.update({
      where: { id },
      data: {
        nome: titulo,
        descricao,
        data: new Date(data),
        horario: hora,
        local,
        tipo,
        ministrante,
        status,
        vagasTotais: Number(capacidade)
      },
    });
    return res.json(evento);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar evento." });
  }
});

routes.delete('/eventos/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.evento.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Erro ao deletar evento." });
  }
});

routes.get('/eventos/:id/inscritos', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const inscricoes = await prisma.inscricao.findMany({
      where: { eventoId: id },
      orderBy: { nome: 'asc' }
    });
    return res.json(inscricoes);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar inscritos." });
  }
});

routes.post('/noticias', async (req: Request, res: Response) => {
  const { title, excerpt, description, images, author, category, date } = req.body;

  try {
    const noticia = await prisma.noticia.create({
      data: {
        title,
        excerpt,
        description,         
        images: images || [],
        author,
        category,
        date: date ? new Date(date) : new Date(),
      }
    });
    return res.status(201).json(noticia);
  } catch (error) {
    return res.status(400).json({ message: "Erro ao criar notícia." });
  }
});

routes.put('/noticias/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;
  
  if (data.date) data.date = new Date(data.date);

  try {
    const noticia = await prisma.noticia.update({ where: { id }, data });
    return res.json(noticia);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar notícia." });
  }
});

routes.delete('/noticias/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.noticia.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Erro ao deletar notícia." });
  }
});

export default routes;