import { PagesConfig } from '@/config/pages.config'
import { redirect } from 'next/navigation'

export default function Home() {
	redirect(PagesConfig.AUTH)
}
