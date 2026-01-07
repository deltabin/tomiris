'use client'

import { constConfig } from '@/config/const.config'
import { PagesConfig } from '@/config/pages.config'
import { signOut } from '@/lib/auth-client'
import {
	Blocks,
	GitPullRequest,
	LogOut,
	Settings2,
	SquareArrowOutUpRight
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export function Sidebar() {
	const router = useRouter()

	const handleSignOut = () => {
		signOut()
		router.refresh()
	}

	return (
		<aside className="sticky top-24 h-[calc(100vh-8rem)] md:w-48 lg:w-64 bg-[#0D0D0D] rounded-2xl hidden md:flex flex-col p-8 overflow-y-auto">
			<nav className="flex flex-col gap-8">
				<Link
					href={PagesConfig.DASHBOARD}
					className="flex items-center gap-4 text-[#E7E7E7] cursor-pointer"
				>
					<Blocks className="h-6 w-6" />
					<span className="text-sm font-medium tracking-wide">ГЛАВНАЯ</span>
				</Link>
				<div className="flex items-center gap-4 text-[#E7E7E7] cursor-pointer">
					<GitPullRequest className="h-6 w-6" />
					<span className="text-sm font-medium tracking-wide">ЗАЯВКИ</span>
				</div>
			</nav>

			<div className="mt-auto pt-8 border-t border-[#1F1F1F] flex flex-col gap-8">
				<Link
					href={constConfig.HELP_NUMBER}
					className="flex items-center gap-4 text-[#919191] hover:text-[#E7E7E7] transition-colors cursor-pointer"
				>
					<SquareArrowOutUpRight className="h-6 w-6" />
					<span className="text-sm font-medium tracking-wide">ПОМОЩЬ</span>
				</Link>
				<div className="flex items-center gap-4 text-[#919191] hover:text-[#E7E7E7] transition-colors cursor-pointer">
					<Settings2 className="h-6 w-6" />
					<span className="text-sm font-medium tracking-wide">НАСТРОЙКИ</span>
				</div>
				<div
					className="flex items-center gap-4 text-[#919191] hover:text-[#E7E7E7] transition-colors cursor-pointer"
					onClick={() => {
						handleSignOut()
					}}
				>
					<LogOut className="h-6 w-6" />
					<span className="text-sm font-medium tracking-wide">ВЫЙТИ</span>
				</div>
			</div>
		</aside>
	)
}
