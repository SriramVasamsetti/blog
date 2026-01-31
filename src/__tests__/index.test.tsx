import { render, screen } from '@testing-library/react'
import Home from '../pages/index'
import '@testing-library/jest-dom'

// Mock the environment variables
process.env.NEXT_PUBLIC_SITE_NAME = 'Test Blog'

describe('Home', () => {
  it('renders a heading', () => {
    const mockPosts = [
      {
        slug: 'test-post',
        title: 'Test Post',
        date: '2024-01-01',
        excerpt: 'This is a test post',
        author: 'Test Author',
        tags: ['test'],
        readingTime: '5 min read',
      },
    ]

    render(<Home recentPosts={mockPosts} />)

    const heading = screen.getByRole('heading', {
      name: /Welcome to Premium Dev Blog/i,
    })

    expect(heading).toBeInTheDocument()
  })

  it('renders post list', () => {
     const mockPosts = [
      {
        slug: 'test-post',
        title: 'Test Post',
        date: '2024-01-01',
        excerpt: 'This is a test post',
        author: 'Test Author',
        tags: ['test'],
        readingTime: '5 min read',
      },
    ]

    render(<Home recentPosts={mockPosts} />)

    const postList = screen.getByTestId('post-list')
    expect(postList).toBeInTheDocument()

    const postCard = screen.getByTestId('post-card-test-post')
    expect(postCard).toBeInTheDocument()
  })
})
