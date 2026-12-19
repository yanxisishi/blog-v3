import { defineNuxtModule } from 'nuxt/kit'
import blogConfig from '../blog.config'

export default defineNuxtModule({
	meta: { name: 'giscus' },
	async setup(_, nuxt) {
		const { repo, repoId, category } = blogConfig.giscus
		const config = nuxt.options.runtimeConfig.public
		if (!repo || !repoId || config.giscusCategoryId || nuxt.options._prepare)
			return

		// 仅在启动或构建时查询一次，让静态页面也能使用刚启用的讨论分类。
		try {
			const url = new URL('https://giscus.app/api/discussions/categories')
			url.searchParams.set('repo', repo)
			const response = await fetch(url, { signal: AbortSignal.timeout(8000) })
			if (!response.ok)
				throw new Error(`HTTP ${response.status}`)

			const data: { repositoryId: string, categories: { name: string, id: string }[] } = await response.json()
			const match = data.categories.find(item => item.name === category)
			if (data.repositoryId !== repoId || !match?.id)
				throw new Error(`未找到 ${repo} 的 ${category} 分类`)

			config.giscusCategoryId = match.id
		}
		catch (error) {
			console.warn('[Giscus] 评论暂未启用，请检查仓库授权和讨论分类。', error instanceof Error ? error.message : error)
		}
	},
})
