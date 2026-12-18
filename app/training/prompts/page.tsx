import { createMetadata } from '@/lib/seo'
import { PromptLibrary } from './prompt-library'

export const metadata = createMetadata({ title: 'Free AI Prompt Library for Small Businesses | Bear Media', description: 'Practical, copyable AI prompts for everyday business tasks, from emails and quotations to property marketing and meeting notes. Browse anonymous examples for 13 business areas.', path: '/training/prompts', image: '/assets/brand/training-share.jpg', imageAlt: 'Bear Media practical AI training' })

export default function PromptLibraryPage() { return <PromptLibrary /> }
