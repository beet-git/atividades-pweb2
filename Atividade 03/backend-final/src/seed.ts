import dataSource from './data-source';
import { Tarefa } from './tarefas/entities/tarefa.entity';

async function seed() {
  await dataSource.initialize();

  const repository = dataSource.getRepository(Tarefa);

  await repository.clear();

  await repository.save([
    {
      titulo: 'Estudar NestJS',
      descricao: 'Aprender integração com TypeORM',
      concluida: false,
    },
    {
      titulo: 'Preparar atividade',
      descricao: 'Finalizar atividade de Programação Web 2',
      concluida: true,
    },
  ]);

  console.log('Dados iniciais inseridos com sucesso!');

  await dataSource.destroy();
}

seed().catch((error) => {
  console.error('Erro ao executar seed:', error);
  process.exit(1);
});
