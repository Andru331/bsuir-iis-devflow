import { isValidEmail } from '../src/validate';

describe('Валидация email', () => {
  it('принимает корректный адрес с плюсом и поддоменом', () => {
    expect(isValidEmail(' author+demo@mail.example.org ')).toBe(true);
  });

  it.each(['', 'person@localhost', 'person @example.org', 'person@example..org', null])(
    'отклоняет значение %p',
    (value) => expect(isValidEmail(value)).toBe(false),
  );
});
