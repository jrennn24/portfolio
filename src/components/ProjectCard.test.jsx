import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ProjectCard from './ProjectCard'

const base = {
    id: 'p1',
    title: 'Test Project',
    description: 'A test description.',
    techStack: ['React', 'Tailwind CSS'],
    demoUrl: '',
    repoUrl: 'https://github.com/example/repo',
    image: '',
}

describe('ProjectCard', () => {
    it('shows the title and tech stack', () => {
        render(<ProjectCard project={base} />)
        expect(screen.getByText('Test Project')).toBeInTheDocument()
        expect(screen.getByText('React')).toBeInTheDocument()
    })

    it('hides the demo link when there is no demoUrl', () => {
        render(<ProjectCard project={base} />)
        expect(screen.queryByText('Live Demo')).not.toBeInTheDocument()
        expect(screen.getByText('Source Code')).toBeInTheDocument()
    })

    it('shows the demo link when demoUrl exists', () => {
        render(<ProjectCard project={{ ...base, demoUrl: 'https://example.com' }} />)
        expect(screen.getByText('Live Demo')).toBeInTheDocument()
    })
})