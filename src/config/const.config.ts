import 'dotenv/config'

export class constConfig {
	static readonly LOCAL_ADDRESS = process.env.LOCAL_ADDRESS!
	static readonly PRODUCTION_ADDRESS = process.env.PRODUCTION_ADDRESS!
	static readonly HELP_NUMBER = 'https://wa.me/77075222047'
}
