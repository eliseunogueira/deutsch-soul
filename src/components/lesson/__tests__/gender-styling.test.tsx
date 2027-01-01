/**
 * Tests for Gender Styling Components
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ItemCard } from '../ItemCard';
import { GenderBadge } from '../GenderBadge';
import type { LearningItem } from '../../../types/lesson';

describe('GenderBadge', () => {
  it('renders null when no gender is provided', () => {
    render(<GenderBadge />);
    // GenderBadge should not render anything when no gender is provided
    const badge = screen.queryByTitle(/masculino|feminino|neutro|plural/);
    expect(badge).toBeNull();
  });

  it('renders masculine gender correctly', () => {
    render(<GenderBadge gender="masculine" />);
    expect(screen.getByText('der')).toBeInTheDocument();
    expect(screen.getByText(/masculino/)).toBeInTheDocument();
  });

  it('renders feminine gender correctly', () => {
    render(<GenderBadge gender="feminine" />);
    expect(screen.getByText('die')).toBeInTheDocument();
    expect(screen.getByText(/feminino/)).toBeInTheDocument();
  });

  it('renders neuter gender correctly', () => {
    render(<GenderBadge gender="neuter" />);
    expect(screen.getByText('das')).toBeInTheDocument();
    expect(screen.getByText(/neutro/)).toBeInTheDocument();
  });

  it('renders plural gender correctly', () => {
    render(<GenderBadge gender="plural" />);
    expect(screen.getByText('die')).toBeInTheDocument();
    expect(screen.getByText(/plural/)).toBeInTheDocument();
  });
});

describe('ItemCard', () => {
  const createMockItem = (genderStyle?: 'masculine' | 'feminine' | 'neuter' | 'plural'): LearningItem => ({
    id: 'test-01',
    category: 'test',
    skill: 'vocabulary',
    register: 'neutral',
    german: 'der Mann',
    portuguese: 'o homem',
    pronunciationApproximation: 'dâr Mann',
    ipa: '/dɛɐ̯ ˈman/',
    audio: {},
    context: 'Test context',
    genderStyle,
  });

  it('renders without gender styling when not specified', () => {
    const item = createMockItem();
    render(<ItemCard item={item} />);
    // Should show german text
    expect(screen.getByText(/der mann/i)).toBeInTheDocument();
    expect(screen.getByText('o homem')).toBeInTheDocument();
  });

  it('renders with masculine gender styling', () => {
    const item = createMockItem('masculine');
    render(<ItemCard item={item} />);
    expect(screen.getByText('der')).toBeInTheDocument();
    expect(screen.getByText(/masculino/)).toBeInTheDocument();
    expect(screen.getByText(/der mann/i)).toBeInTheDocument();
  });

  it('renders with feminine gender styling', () => {
    const item = createMockItem('feminine');
    render(<ItemCard item={item} />);
    expect(screen.getByText('die')).toBeInTheDocument();
    expect(screen.getByText(/feminino/)).toBeInTheDocument();
  });

  it('renders with neuter gender styling', () => {
    const item = createMockItem('neuter');
    render(<ItemCard item={item} />);
    expect(screen.getByText('das')).toBeInTheDocument();
    expect(screen.getByText(/neutro/)).toBeInTheDocument();
  });

  it('renders with plural gender styling', () => {
    const item = createMockItem('plural');
    render(<ItemCard item={item} />);
    expect(screen.getByText('die')).toBeInTheDocument();
    expect(screen.getByText(/plural/)).toBeInTheDocument();
  });
});