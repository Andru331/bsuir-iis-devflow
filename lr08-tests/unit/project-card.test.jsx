import { render, screen } from '@testing-library/react';
import { ProjectCard } from '../src/components/ProjectCard/ProjectCard';

describe('ProjectCard', () => {
  it('рендерит переданные title, description и описание изображения', () => {
    render(<ProjectCard title="Тестовый проект" description="Проверка содержимого карточки"
      imageUrl="/assets/signal.svg" alt="Превью интерфейса" />);
    expect(screen.getByRole('heading', { name: 'Тестовый проект' })).toBeTruthy();
    expect(screen.getByText('Проверка содержимого карточки')).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Превью интерфейса' }).getAttribute('src')).toBe('/assets/signal.svg');
  });
});
