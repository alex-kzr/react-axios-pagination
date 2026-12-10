import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import App from './App';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('loads posts and switches pages', async () => {
  vi.spyOn(axios, 'get').mockResolvedValue({ data: Array.from({ length: 30 }, (_, i) => ({ id: i + 1, title: `Post ${i + 1}` })) });
  const user = userEvent.setup();
  render(<App />);
  expect(await screen.findByText('Post 1')).toBeTruthy();
  await user.click(screen.getByRole('link', { name: '2' }));
  expect(screen.getByText('Post 11')).toBeTruthy();
  expect(screen.queryByText('Post 1')).toBeNull();
});
