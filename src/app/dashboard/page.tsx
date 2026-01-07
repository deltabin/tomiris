import { Header } from '@/components/layout/header/Header'
import { Sidebar } from '@/components/layout/sidebar/Sidebar'
import { PagesConfig } from '@/config/pages.config'
import { auth } from '@/lib/auth'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
	title: 'ГЛАВНАЯ'
}

export default async function DashboardPage() {
	const session = await auth.api.getSession({
		headers: await headers()
	})

	if (!session) {
		redirect(PagesConfig.AUTH)
	}

	return (
		<div className="relative h-screen w-full bg-black text-white overflow-hidden">
			<Header />
			{/* Main Scrollable Area */}
			<div className="h-full overflow-y-auto no-scrollbar">
				<main className="flex gap-6 p-6 pt-24 min-h-full">
					<Sidebar />

					{/* Main Content Container */}
					<div className="flex-1 flex flex-col gap-6 min-w-0"></div>
				</main>
			</div>
		</div>
	)
}
