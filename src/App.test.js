// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders DevGPTMentorship title', () => {
    render(<App />);
    const titleElement = screen.getByText(/DevGPTMentorship/i);
    expect(titleElement).toBeInTheDocument();
});
