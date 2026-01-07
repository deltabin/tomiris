'use client'

import { Button } from '@/components/ui/Button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { PagesConfig } from '@/config/pages.config'
import { signIn, signUp, useSession } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Auth() {
	const { data: session, isPending } = useSession()

	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [name, setName] = useState('')
	const [error, setError] = useState<string | null>(null)
	const router = useRouter()

	const handleSignUp = async (e: React.FormEvent) => {
		e.preventDefault()
		setError(null)

		try {
			if (password.length < 6) {
				throw new Error('Пароль должен содержать минимум 6 символов')
			}

			if (!name.trim()) {
				throw new Error('Введите полное имя')
			}

			const result = await signUp.email({ email, password, name })

			if (result.error) {
				throw new Error(result.error.message)
			}

			router.push(PagesConfig.DASHBOARD)
		} catch (error: unknown) {
			setError(
				error instanceof Error
					? error.message
					: 'Произошла ошибка при регистрации'
			)
		}
	}

	const handleSignIn = async (e: React.FormEvent) => {
		e.preventDefault()

		setError(null)

		try {
			const result = await signIn.email({ email, password })

			if (result.error) {
				throw new Error(result.error.message)
			}

			router.push(PagesConfig.DASHBOARD)
			router.refresh()
		} catch (error: unknown) {
			setError(
				error instanceof Error ? error.message : 'Неверная почта или пароль'
			)
		}
	}

	return (
		<div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
			<div className="w-full max-w-md">
				<div className="mb-8 text-center">
					<h1 className="text-4xl font-bold text-foreground mb-2">TOMIRIS</h1>
					<p className="text-muted-foreground">Портал для жильцов</p>
				</div>
				<Card className="border-border shadow-lg">
					<CardHeader className="space-y-1">
						<CardTitle className="text-2xl font-bold text-card-foreground">
							Добро пожаловать
						</CardTitle>
						<CardDescription className="text-card-foreground">
							Войдите или зарегистрируйтесь в системе
						</CardDescription>
					</CardHeader>
					<CardContent>
						<Tabs
							defaultValue="login"
							className="w-full"
						>
							<TabsList className="grid w-full grid-cols-2 mb-6">
								<TabsTrigger value="login">Вход</TabsTrigger>
								<TabsTrigger value="signup">Регистрация</TabsTrigger>
							</TabsList>

							<TabsContent value="login">
								<form
									onSubmit={handleSignIn}
									className="space-y-4"
								>
									<div className="space-y-2">
										<Label
											htmlFor="login-email"
											className="text-card-foreground"
										>
											Почта
										</Label>
										<Input
											id="login-email"
											type="tel"
											required
											value={email}
											onChange={e => setEmail(e.target.value)}
											className="border-border bg-background text-foreground"
										/>
										<p className="text-xs text-muted-foreground">
											Формат: khakimov.alikhan@gmail.com
										</p>
									</div>
									<div className="space-y-2">
										<Label
											htmlFor="login-password"
											className="text-card-foreground"
										>
											Пароль
										</Label>
										<Input
											id="login-password"
											type="password"
											placeholder="Введите пароль"
											required
											value={password}
											onChange={e => setPassword(e.target.value)}
											className="border-border bg-background text-foreground"
										/>
									</div>
									{error && (
										<div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20">
											{error}
										</div>
									)}
									<Button
										type="submit"
										className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
										disabled={isPending}
									>
										{isPending ? 'Вход...' : 'Войти'}
									</Button>
								</form>
							</TabsContent>

							<TabsContent value="signup">
								<form
									onSubmit={handleSignUp}
									className="space-y-4"
								>
									<div className="space-y-2">
										<Label
											htmlFor="signup-fullname"
											className="text-foreground"
										>
											Полное имя
										</Label>
										<Input
											id="signup-fullname"
											type="text"
											required
											value={name}
											onChange={e => setName(e.target.value)}
											className="border-border bg-background text-foreground"
										/>
									</div>
									<div className="space-y-2">
										<Label
											htmlFor="signup-email"
											className="text-foreground"
										>
											Почта
										</Label>
										<Input
											id="signup-email"
											type="tel"
											required
											value={email}
											onChange={e => setEmail(e.target.value)}
											className="border-border bg-background text-foreground"
										/>
										<p className="text-xs text-muted-foreground">
											Формат: khakimov.alikhan@gmail.com
										</p>
									</div>
									<div className="space-y-2">
										<Label
											htmlFor="signup-password"
											className="text-foreground"
										>
											Пароль
										</Label>
										<Input
											id="signup-password"
											type="password"
											placeholder="Минимум 6 символов"
											required
											value={password}
											onChange={e => setPassword(e.target.value)}
											className="border-border bg-background text-foreground"
										/>
									</div>
									{error && (
										<div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20">
											{error}
										</div>
									)}
									<Button
										type="submit"
										className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
										disabled={isPending}
									>
										{isPending ? 'Регистрация...' : 'Зарегистрироваться'}
									</Button>
								</form>
							</TabsContent>
						</Tabs>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
