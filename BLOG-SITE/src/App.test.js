import { render, screen } from '@testing-library/react';
import App from './App';

describe('App component', () => {
  test('renders Header with author props', () => {
    render(<App />);
    expect(screen.getByText('Jessie K. Parker')).toBeInTheDocument();
  });

  test('renders About component with author props', () => {
    render(<App />);
    expect(screen.getByText('About the author')).toBeInTheDocument();
    expect(screen.getByText(/I build stories and interfaces/i)).toBeInTheDocument();
  });

  test('renders ArticleList with article titles', () => {
    render(<App />);
    expect(screen.getByText('Design Systems for Personal Blogs')).toBeInTheDocument();
    expect(screen.getByText('Writing Web Content with React Components')).toBeInTheDocument();
  });

  test('passes props correctly to all components', () => {
    render(<App />);
    // Verify Header received author name
    expect(screen.getByText('Jessie K. Parker')).toBeInTheDocument();
    // Verify About received author bio
    expect(screen.getByText(/I build stories and interfaces/i)).toBeInTheDocument();
    // Verify ArticleList received articles
    expect(screen.getByText('From Idea to Publish: Your Blog Workflow')).toBeInTheDocument();
  });
});
