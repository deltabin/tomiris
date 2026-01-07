'use client'

import { Avatar, AvatarFallback } from '@/components/ui/Avatar'
import { useSession } from '@/lib/auth-client'
import { getInitials } from '@/lib/get-initials'
import { Building2 } from 'lucide-react'

export function Header() {
	const { data: session } = useSession()

	const initials = getInitials(session?.user.name)

	return (
		<header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-6 bg-black/10 backdrop-blur-[120px]">
			<div className="flex items-center gap-3">
				<Building2 className="h-8 w-8 text-primary" />
				<div>
					<h1 className="text-2xl font-bold text-foreground">TOMIRIS</h1>
					<p className="text-sm text-muted-foreground">Жилой комплекс</p>
				</div>
			</div>
			<Avatar className="h-10 w-10 rounded-full  hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-white/20">
				<AvatarFallback>{initials}</AvatarFallback>
			</Avatar>
		</header>
	)
}
